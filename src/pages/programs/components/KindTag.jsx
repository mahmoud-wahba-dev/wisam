import { PROGRAM_KINDS } from "@/data/ourPrograms";

// "برنامج مستمر" / "برنامج موسمي" pill. Renders nothing without a kind.
const KindTag = ({ kind, className = "" }) => {
  if (!kind) return null;
  const continuous = kind === "continuous";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
        continuous ? "bg-success/15 text-success" : "bg-info/15 text-info"
      } ${className}`}
    >
      {PROGRAM_KINDS[kind]}
    </span>
  );
};

export default KindTag;
