import youtubeVideos from "@/data/youtubeVideos.json";
import { YOUTUBE_CHANNEL_LABEL, YOUTUBE_CHANNEL_URL } from "@/data/todaySlider";
import MediaHero from "./components/MediaHero";
import ProgramAlbums from "./components/ProgramAlbums";

const heroImages = youtubeVideos.slice(0, 18).map((v) => ({ src: v.thumb }));

const VideosPage = () => (
  <>
    <MediaHero
      images={heroImages}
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
