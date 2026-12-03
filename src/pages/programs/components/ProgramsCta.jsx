import { Link } from "react-router";
import { Mail } from "lucide-react";

const ProgramsCta = () => (
  <div className="flex flex-col items-start gap-4 rounded-box border border-base-300 bg-base-100 p-6 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 className="text-lg font-bold text-secondary">
        للتسجيل أو الاستفسار عن البرامج
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-secondary/70">
        تواصل معنا وسنوافيك بمواعيد البرامج وشروط الالتحاق بها.
      </p>
    </div>
    <Link
      to="/contact/contact-us"
      className="btn btn-primary whitespace-nowrap rounded-full px-6"
    >
      <Mail className="size-4" aria-hidden="true" />
      تواصل معنا
    </Link>
  </div>
);

export default ProgramsCta;
