import youtubeVideos from "@/data/youtubeVideos.json";
import { socialLinks } from "@/data/contact";

// Content for the «واجهتنا الإعلامية» coverflow slider on the home page: the
// association's YouTube videos, newest first. The list is generated locally by
// `npm run sync-videos` (scripts/sync-videos.mjs) and committed; don't edit
// youtubeVideos.json by hand.

export const TODAY_SLIDER_TITLE = "واجهتنا الإعلامية";
export const TODAY_SLIDER_ARIA_LABEL = "واجهتنا الإعلامية: أحدث فيديوهات جمعية وسام على يوتيوب";

// Large low-contrast phrases drifting behind the slider.
export const TODAY_SLIDER_GHOST_LINES = ["حيث تبدأ الحكاية..", "وتصنع الأثر"];

export const YOUTUBE_CHANNEL_URL = socialLinks.find((link) => link.id === "youtube").href;
export const YOUTUBE_CHANNEL_LABEL = "زيارة قناتنا على يوتيوب";
export const YOUTUBE_WATCH_LABEL = "مشاهدة على يوتيوب";

// Type label shown on every card and in the player.
export const VIDEO_KIND_LABEL = { short: "شورتس", video: "فيديو" };

// Gregorian calendar with Latin digits, e.g. "ديسمبر 2026" (plain "ar-SA"
// would default to the Hijri calendar).
const monthYear = new Intl.DateTimeFormat("ar-u-ca-gregory-nu-latn", {
  month: "long",
  year: "numeric",
});

export const todaySliderItems = youtubeVideos.map((video) => ({
  id: `yt-${video.id}`,
  youtubeId: video.id,
  short: video.short,
  title: video.title,
  caption: video.title,
  image: video.thumb,
  badge: video.short ? VIDEO_KIND_LABEL.short : VIDEO_KIND_LABEL.video,
  category: video.publishedAt ? monthYear.format(new Date(video.publishedAt)) : "",
}));

// Start a little in, so the newest videos sit near the centre with cards on
// both sides.
export const TODAY_SLIDER_INITIAL_INDEX = Math.max(0, Math.min(2, todaySliderItems.length - 1));
