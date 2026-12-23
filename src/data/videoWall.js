import loops from "./videoLoops.json";

/** Self-hosted 6 s looping clips for the video wall on /media-center/videos. */
export const videoWallClips = loops.map(({ id }) => ({
  id,
  src: `/videos/wall/${id}.mp4`,
  poster: `/videos/wall/${id}.webp`,
}));
