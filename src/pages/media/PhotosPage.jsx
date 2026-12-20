import photosData from "@/data/programPhotosData.json";
import { cldImage } from "@/lib/cloudinary";
import MediaHero from "./components/MediaHero";
import ProgramAlbums from "./components/ProgramAlbums";

// The «أفضل الصور» set (npm run sync-photos), cropped to tall posters. Until
// that set is uploaded, a few photos from each album stand in.
const HERO_FALLBACK_PER_ALBUM = 4;
const heroPhotos = photosData.hero?.length
  ? photosData.hero
  : Object.values(photosData.byTag).flatMap((photos) =>
      photos.slice(0, HERO_FALLBACK_PER_ALBUM),
    );
const heroImages = heroPhotos.map((photo) => cldImage(photo, "poster"));

const PhotosPage = () => (
  <>
    <MediaHero
      images={heroImages}
      breadcrumbLabel="شواهد"
      title="شواهدُ تروي الأثر"
      subtitle="شواهد تروي الأثر — لحظات من برامج جمعيتكم تحكي قصص الإنجاز والنجاح"
      ctaLabel="تعرف على برامجنا"
      ctaTo="/our-programs"
    />
    <ProgramAlbums />
  </>
);

export default PhotosPage;
