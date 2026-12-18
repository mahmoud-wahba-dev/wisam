import { Camera } from "lucide-react";

const PhotosPage = () => {
  return (
    <div className="mt-10 max-w-2xl rounded-4xl bg-white/10 p-6 backdrop-blur-sm sm:p-8">
      <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
        <Camera className="size-6" strokeWidth={1.8} aria-hidden="true" />
      </span>

      <h2 className="mt-5 text-2xl font-extrabold leading-snug">
        شواهد (صور)
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-white/70">
        نعمل على تجهيز معرض الصور. ترقبوا مجموعة من اللقطات المميزة لأنشطة
        وفعاليات الجمعية.
      </p>
    </div>
  );
};

export default PhotosPage;
