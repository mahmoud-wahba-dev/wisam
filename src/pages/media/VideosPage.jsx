import youtubeVideos from "@/data/youtubeVideos.json";
import { YOUTUBE_CHANNEL_LABEL, YOUTUBE_CHANNEL_URL } from "@/data/todaySlider";
import MediaHero from "./components/MediaHero";
import ProgramAlbums from "./components/ProgramAlbums";

// Shorts/reels boot slower in the hero wall, so the scrolling tiles use the
// regular uploads only. hqdefault is enough for the small cropped cards.
const heroVideos = youtubeVideos
  .filter((video) => !video.short)
  .slice(0, 12)
  .map((video) => ({
    id: video.id,
    thumb: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
    short: false,
  }));

const VideosPage = () => (
  <>
    <MediaHero
      videos={heroVideos}
      breadcrumbLabel="مشاهد"
      title="مشاهدُ تروي الأثر"
      subtitle="لحظات مرئية من برامج جمعيتكم تحكي قصص الإنجاز والنجاح"
      ctaLabel={YOUTUBE_CHANNEL_LABEL}
      ctaHref={YOUTUBE_CHANNEL_URL}
    />
    <ProgramAlbums />
  </>
);

export default VideosPage;
