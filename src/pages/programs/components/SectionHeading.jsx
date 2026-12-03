const SectionHeading = ({ id, title, subtitle }) => (
  <div>
    <h2 id={id} className="text-2xl font-extrabold text-secondary sm:text-3xl">
      {title}
    </h2>
    <span className="mt-3 block h-1 w-14 rounded-full bg-primary" />
    {subtitle && <p className="mt-3 text-sm text-secondary/60">{subtitle}</p>}
  </div>
);

export default SectionHeading;
