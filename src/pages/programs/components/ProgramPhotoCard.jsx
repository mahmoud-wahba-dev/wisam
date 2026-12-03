import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { programPath } from "@/data/ourPrograms";
import KindTag from "./KindTag";
import ProgramCover from "./ProgramCover";

// Tall photo card linking to a program's page.
const ProgramPhotoCard = ({ program, sizes }) => (
  <Link
    to={programPath(program)}
    className="group relative flex aspect-4/5 flex-col justify-end overflow-hidden rounded-box
      bg-secondary text-white shadow-xl shadow-secondary/10 focus-visible:outline-none
      focus-visible:ring-4 focus-visible:ring-primary/60"
  >
    <ProgramCover
      program={program}
      sizes={sizes}
      className="absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700
        ease-out group-hover:scale-105"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-linear-to-t from-secondary via-secondary/45 to-transparent"
    />

    <div className="relative p-5">
      <KindTag kind={program.kind} solid className="mb-3" />
      <h3 className="text-xl font-extrabold leading-snug">{program.name}</h3>
      {(program.tagline || program.description) && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/80">
          {program.tagline ?? program.description[0]}
        </p>
      )}
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">
        اكتشف البرنامج
        <ArrowLeft
          className="size-4 transition-transform duration-300 group-hover:-translate-x-1
            motion-reduce:transition-none"
          aria-hidden="true"
        />
      </span>
    </div>
  </Link>
);

export default ProgramPhotoCard;
