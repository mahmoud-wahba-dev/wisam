import { programs } from "@/data/programs";
import { newsItems } from "@/data/news";
import { cldImage } from "@/lib/cloudinary";

// Content for the "وسام اليوم" coverflow slider on the home page. Items are
// mapped from the existing sections (يحدث الآن / منجزاتنا / أخبار الجمعية) so
// the copy lives in one place. Add a `video` path to any item to make the play
// button open a real video instead of the enlarged image.

export const TODAY_SLIDER_TITLE = "وسام اليوم";
export const TODAY_SLIDER_ARIA_LABEL = "وسام اليوم: أبرز البرامج والمنجزات والأخبار";

// Large low-contrast phrases drifting behind the slider.
export const TODAY_SLIDER_GHOST_LINES = ["حيث تبدأ الحكاية..", "وتصنع الأثر"];

const CATEGORY = {
  now: "يحدث الآن",
  achievement: "منجزاتنا",
  news: "أخبار الجمعية",
};

const program = (id, category, video) => {
  const item = programs.find((entry) => entry.id === id);
  return {
    id: `program-${item.id}`,
    category,
    title: item.title,
    caption: `${item.title} | ${item.location}`,
    image: item.image,
    video,
  };
};

const news = (id, category, title) => {
  const item = newsItems.find((entry) => entry.id === id);
  const image = item?.cover
    ? cldImage(item.cover, "cover").src
    : undefined;
  return {
    id: `news-${item.id}`,
    category,
    title,
    caption: `${title} | ${item.date}`,
    image,
  };
};

// Interleaved so the three categories are visible side by side.
export const todaySliderItems = [
  program("child-saturday", CATEGORY.now),
  program("craft-session", CATEGORY.achievement),
  news("mayadeen-al-ashbal", CATEGORY.news, "ميادين الأشبال"),
  program("wind-energy", CATEGORY.now),
  // Demo clip so the client can see the video flow end to end.
  program("library-workshop", CATEGORY.now, "/videos/hero-bg-loop.mp4"),
  program("idea-lab", CATEGORY.achievement),
  news("summer-club", CATEGORY.news, "نادي وسام الصيفي"),
  program("cat-in-a-box", CATEGORY.achievement),
  news("rawah", CATEGORY.news, "برنامج رواح"),
];

export const TODAY_SLIDER_INITIAL_INDEX = 4;
