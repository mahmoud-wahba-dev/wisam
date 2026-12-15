/**
 * Fetches every public video of the association's YouTube channel and writes
 * src/data/youtubeVideos.json (newest first) for the «واجهتنا الإعلامية»
 * carousel on the home page.
 *
 *   npm run sync-videos
 *
 * It also runs automatically before every `npm run build` (prebuild).
 *
 * To show new uploads on the live site: run `npm run sync-videos` locally,
 * then commit and push src/data/youtubeVideos.json. Vercel needs no settings:
 * it has no key on purpose and builds from the committed JSON.
 *
 * Required only in .env.local (gitignored; never commit it, never prefix it
 * with VITE_):
 *   YOUTUBE_API_KEY=<Google Cloud key with "YouTube Data API v3" enabled>
 *
 * If the key is missing or YouTube can't be reached, the script exits
 * successfully and keeps the committed JSON, so a build never fails because
 * of it.
 */

import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "../src/data/youtubeVideos.json");

const HANDLE = "@Wisam_org";
const API = "https://www.googleapis.com/youtube/v3";
// YouTube Shorts are at most 3 minutes long; only those are probed.
const SHORT_MAX_SECONDS = 180;

const key = process.env.YOUTUBE_API_KEY;

const skip = (reason) => {
  console.warn(`sync-videos: ${reason}`);
  console.warn("sync-videos: keeping the existing src/data/youtubeVideos.json.");
  process.exit(0);
};

if (!key) {
  // Expected on Vercel: the committed list is used as-is.
  console.log("sync-videos: no YOUTUBE_API_KEY here; using the committed video list.");
  process.exit(0);
}

const api = async (path, params) => {
  const url = new URL(`${API}/${path}`);
  for (const [name, value] of Object.entries({ ...params, key })) {
    url.searchParams.set(name, value);
  }
  const res = await fetch(url);
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${path}: ${res.status} ${body?.error?.message ?? res.statusText}`);
  }
  return body;
};

// ISO 8601 duration ("PT1H2M3S") to seconds.
const toSeconds = (iso = "") => {
  const [, h = 0, m = 0, s = 0] = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) ?? [];
  return Number(h) * 3600 + Number(m) * 60 + Number(s);
};

// /shorts/<id> answers 200 for a Short and redirects to /watch for a normal video.
const isShort = async (id) => {
  try {
    const res = await fetch(`https://www.youtube.com/shorts/${id}`, {
      method: "HEAD",
      redirect: "manual",
    });
    return res.status === 200;
  } catch {
    return false;
  }
};

// Only 16:9 thumbnails: the 4:3 "standard"/"high" sizes have black bars baked
// in above and below the picture. hq720 (1280x720) exists for most videos but
// isn't listed by the API, so it is probed.
const bestThumb = async (id, thumbs = {}) => {
  if (thumbs.maxres) return thumbs.maxres.url;
  const hq720 = `https://i.ytimg.com/vi/${id}/hq720.jpg`;
  try {
    if ((await fetch(hq720, { method: "HEAD" })).ok) return hq720;
  } catch {
    // fall through to the API's own 16:9 size
  }
  return (thumbs.medium ?? thumbs.high ?? thumbs.default)?.url;
};

try {
  console.log(`Fetching ${HANDLE} from YouTube…`);

  const channel = await api("channels", { part: "contentDetails", forHandle: HANDLE });
  const ch = channel.items?.[0];
  if (!ch) throw new Error(`channel ${HANDLE} not found`);
  const uploads = ch.contentDetails.relatedPlaylists.uploads;
  console.log(`  channel: ${ch.id}`);

  const ids = [];
  let pageToken;
  do {
    const page = await api("playlistItems", {
      part: "contentDetails",
      playlistId: uploads,
      maxResults: 50,
      ...(pageToken ? { pageToken } : {}),
    });
    ids.push(...page.items.map((item) => item.contentDetails.videoId));
    pageToken = page.nextPageToken;
  } while (pageToken);

  const videos = [];
  for (let i = 0; i < ids.length; i += 50) {
    const batch = await api("videos", {
      part: "snippet,contentDetails,status",
      id: ids.slice(i, i + 50).join(","),
    });
    videos.push(...batch.items);
  }

  const playable = videos.filter(
    (v) =>
      v.status.privacyStatus === "public" &&
      v.status.embeddable !== false &&
      v.snippet.liveBroadcastContent === "none",
  );

  const result = [];
  for (const v of playable) {
    const durationSec = toSeconds(v.contentDetails.duration);
    result.push({
      id: v.id,
      title: v.snippet.title,
      publishedAt: v.snippet.publishedAt,
      durationSec,
      short: durationSec <= SHORT_MAX_SECONDS ? await isShort(v.id) : false,
      thumb: await bestThumb(v.id, v.snippet.thumbnails),
    });
  }

  result.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  if (result.length === 0) skip("the channel returned no playable videos.");

  writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);
  const shorts = result.filter((v) => v.short).length;
  console.log(`  ${result.length} video(s), ${shorts} of them Shorts`);
  console.log(`Wrote ${OUT}`);
} catch (err) {
  skip(err.message);
}
