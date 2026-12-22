import youtubeVideos from "@/data/youtubeVideos.json";
import { YOUTUBE_CHANNEL_LABEL, YOUTUBE_CHANNEL_URL } from "@/data/todaySlider";
import MediaHero from "./components/MediaHero";
import ProgramAlbums from "./components/ProgramAlbums";

const heroVideos = youtubeVideos.slice(0, 18).map((v) => ({
  id: v.id,
  thumb: v.thumb,
  short: v.short,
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
