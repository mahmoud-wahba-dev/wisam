import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { executiveDirector as director } from "@/data/about";
import AboutHero from "./components/AboutHero";
import MemberAvatar from "./components/MemberAvatar";
import Sparkle from "./components/Sparkle";
import { reveal, stagger } from "./components/motion";

const TITLE = "المدير التنفيذي";

const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.2 0-.3 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

const ContactCard = ({ href, icon: Icon, iconClass, label, value, external }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noreferrer" : undefined}
    className="group flex items-center gap-4 rounded-box border border-base-300 p-4
      transition-colors duration-300 hover:border-primary/60 hover:bg-primary/5"
  >
    <span className={`grid size-12 shrink-0 place-items-center rounded-full ${iconClass}`}>
      <Icon className="size-5" aria-hidden="true" />
    </span>
    <span className="min-w-0">
      <span className="block text-xs font-bold text-secondary/60">{label}</span>
      <span dir="ltr" className="block truncate text-base font-bold text-secondary">
        {value}
      </span>
    </span>
  </a>
);

const ExecutiveDirector = () => {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <AboutHero crumbs={["عن وسام", TITLE]} title={TITLE} />

      <section className="bg-base-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.article
            variants={stagger(0.16)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-2xl
              shadow-secondary/10 lg:grid lg:grid-cols-[380px_1fr]"
          >
            <motion.div
              variants={reveal}
              className="brand-gradient relative flex flex-col items-center justify-center
                overflow-hidden px-6 py-12 text-center text-white"
            >
              <Sparkle className="start-6 top-8 size-7" delay={0.3} />
              <Sparkle className="end-8 top-20 size-4" delay={1.2} />
              <Sparkle className="end-6 bottom-10 size-5" delay={2} />

              <div className="relative">
                {/* Slowly rotating orange → teal halo behind the portrait */}
                <motion.span
                  aria-hidden="true"
                  animate={reduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 12, ease: "linear", repeat: Infinity }}
                  className="absolute -inset-4 rounded-full bg-conic from-primary via-accent to-primary
                    opacity-70 blur-xl"
                />
                <span className="relative block rounded-full bg-base-100 p-2 shadow-2xl">
                  <MemberAvatar
                    name={director.name}
                    photo={director.photo}
                    className="size-44 sm:size-52"
                  />
                </span>
              </div>

              <p className="mt-7 inline-flex items-center rounded-full border border-primary/50
                bg-primary/15 px-5 py-1.5 text-sm text-amber-light">
                {director.role}
              </p>
            </motion.div>

            <motion.div variants={reveal} className="p-6 sm:p-10">
              <p className="text-sm font-bold text-accent">القيادة التنفيذية</p>
              <h2 className="mt-2 text-3xl font-bold leading-snug text-secondary sm:text-4xl">
                {director.name}
              </h2>
              <p className="mt-4 text-base leading-loose text-secondary/75">
                {director.bio}
              </p>

              <h3 className="mt-8 text-sm font-bold text-secondary/60">
                للتواصل المباشر
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <ContactCard
                  href={`mailto:${director.email}`}
                  icon={Mail}
                  iconClass="bg-accent/10 text-accent"
                  label="البريد الإلكتروني"
                  value={director.email}
                />
                <ContactCard
                  href={director.phoneHref}
                  icon={Phone}
                  iconClass="bg-primary/10 text-primary"
                  label="هاتف"
                  value={director.phoneDisplay}
                />
                <ContactCard
                  href={director.whatsappHref}
                  icon={WhatsAppIcon}
                  iconClass="bg-[#25D366]/10 text-[#25D366]"
                  label="واتساب"
                  value={director.phoneDisplay}
                  external
                />
              </div>
            </motion.div>
          </motion.article>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ExecutiveDirector;
