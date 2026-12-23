import { YOUTUBE_CHANNEL_LABEL, YOUTUBE_CHANNEL_URL } from "@/data/todaySlider";
import { videoWallClips } from "@/data/videoWall";
import MediaHero from "./components/MediaHero";
import VideoGrid from "./components/VideoGrid";

const VideosPage = () => (
  <>
    <MediaHero
      videos={videoWallClips}
      breadcrumbLabel="مشاهد"
      title="مشاهدُ تروي الأثر"
      subtitle="لحظات مرئية من برامج جمعيتكم تحكي قصص الإنجاز والنجاح"
      ctaLabel={YOUTUBE_CHANNEL_LABEL}
      ctaHref={YOUTUBE_CHANNEL_URL}
    />
    <VideoGrid />
  </>
);

export default VideosPage;
