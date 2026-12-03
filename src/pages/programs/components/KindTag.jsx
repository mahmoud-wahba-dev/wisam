import { PROGRAM_KINDS } from "@/data/ourPrograms";

// "برنامج مستمر" / "برنامج موسمي" pill. Renders nothing without a kind.
// `solid` is for tags that sit on photos, where the soft tint is unreadable.
const KindTag = ({ kind, solid = false, className = "" }) => {
  if (!kind) return null;
  const continuous = kind === "continuous";
  const tone = solid
    ? continuous
      ? "bg-success text-success-content"
      : "bg-info text-info-content"
    : continuous
      ? "bg-success/15 text-success"
      : "bg-info/15 text-info";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${tone} ${className}`}
    >
      {PROGRAM_KINDS[kind]}
    </span>
  );
};

export default KindTag;
