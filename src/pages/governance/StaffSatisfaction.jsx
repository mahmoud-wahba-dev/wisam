import { useState } from "react";
import { Users } from "lucide-react";
import SectionPage from "@/pages/section/SectionPage";

const RELATIONSHIPS = [
  "موظف",
  "متطوع",
  "متدرب",
  "أخرى",
];

const RATINGS = [
  { value: "5", label: "راضي جداً",  sub: "5/5" },
  { value: "4", label: "جيدة جداً",  sub: "4/5" },
  { value: "3", label: "جيدة",       sub: "3/5" },
  { value: "2", label: "مقبولة",     sub: "2/5" },
  { value: "1", label: "غير راضي",   sub: "1/5" },
];

const QUESTIONS = [
  { id: "suggestions", text: "هل يتم أخذ مقترحاتي بعين الاعتبار؟" },
  { id: "training",    text: "هل يتم التعرف من قبل الجمعية في حال كانت لدي احتياجات تدريبية؟" },
  { id: "clarity",     text: "تم شرح مهامي والأخطار المرتبطة - إن وجدت - بوضوح" },
];

const inputClass =
  "h-11 w-full rounded-xl border border-secondary/15 bg-white px-4 text-sm text-secondary " +
  "placeholder:text-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

const RatingGroup = ({ id, text, value, onChange }) => (
  <fieldset>
    <legend className="mb-2 text-sm font-semibold text-secondary">{text}</legend>
    <div className="flex gap-1 rounded-xl border border-secondary/10 bg-base-200/50 p-2">
      {RATINGS.map((r) => (
        <label
          key={r.value}
          className={`flex flex-1 cursor-pointer flex-col items-center gap-1 rounded-lg px-1 py-2
            transition-colors hover:bg-primary/5
            ${value === r.value ? "bg-primary/10" : ""}`}
        >
          <input
            type="radio"
            name={id}
            value={r.value}
            checked={value === r.value}
            onChange={() => onChange(r.value)}
            className="accent-primary size-4 shrink-0"
          />
          <span className={`text-center text-xs font-medium leading-tight ${value === r.value ? "text-primary" : "text-secondary/70"}`}>
            {r.label}
          </span>
          <span className="text-[10px] text-secondary/35">{r.sub}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

const StaffSatisfaction = () => {
  const [gender, setGender] = useState("");
  const [ratings, setRatings] = useState({ suggestions: "", training: "", clarity: "" });
  const [submitted, setSubmitted] = useState(false);

  const setRating = (id, val) => setRatings((prev) => ({ ...prev, [id]: val }));
  const allRated = QUESTIONS.every((q) => ratings[q.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SectionPage
      section="الحوكمة"
      parent="قياس الرضا"
      title="قياس رضا العاملين"
      intro="رأيكم يبني بيئة عمل أفضل. استبيانكم سري ويُساعدنا على تطوير بيئة العمل والارتقاء بها."
    >
      <div className="mx-auto mt-8 w-[70%] rounded-3xl bg-white p-6 text-secondary shadow-xl shadow-black/15 sm:p-8">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
              <Users className="size-8" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold">شكرًا لمشاركتك</h2>
            <p className="max-w-sm text-sm leading-relaxed text-secondary/70">
              تم إرسال استبيانك بنجاح. نقدّر صراحتك وسنعمل على تحسين بيئة العمل باستمرار.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Row 1: Name + Phone */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-secondary">الاسم الكريم</span>
                <input type="text" name="name" required className={inputClass} placeholder="اكتب اسمك كاملاً" />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-secondary">رقم الجوال</span>
                <div className="relative">
                  <input type="tel" name="phone" dir="ltr" className={`${inputClass} ps-16`} placeholder="5xxxxxxxx" />
                  <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4
                    text-sm font-medium text-secondary/50 after:me-2 after:border-e after:border-secondary/15 after:pe-2 after:content-['']">
                    +966
                  </span>
                </div>
              </label>
            </div>

            {/* Row 2: Email + Gender */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-secondary">البريد الإلكتروني</span>
                <input type="email" name="email" dir="ltr" className={inputClass} placeholder="example@gmail.com" />
              </label>

              <fieldset>
                <legend className="mb-1.5 text-sm font-semibold text-secondary">الجنس</legend>
                <div className="flex h-11 items-center gap-6 rounded-xl border border-secondary/15 px-4">
                  {[{ value: "male", label: "ذكر" }, { value: "female", label: "أنثى" }].map((g) => (
                    <label key={g.value} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="gender"
                        value={g.value}
                        checked={gender === g.value}
                        onChange={() => setGender(g.value)}
                        className="accent-primary size-4"
                      />
                      <span className="text-sm font-medium text-secondary/80">{g.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Row 3: Relationship */}
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-secondary">العلاقة مع الجمعية</span>
              <div className="relative">
                <select name="relationship" defaultValue="" className={`${inputClass} appearance-none`}>
                  <option value="" disabled>اختر علاقتك مع الجمعية</option>
                  {RELATIONSHIPS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-secondary/40">▾</span>
              </div>
            </label>

            <div className="border-t border-secondary/10" />

            {/* Rating questions — 2-col grid, last question spans full width */}
            <div className="grid gap-5 sm:grid-cols-2">
              {QUESTIONS.map((q, i) => (
                <div key={q.id} className={i === QUESTIONS.length - 1 && QUESTIONS.length % 2 !== 0 ? "sm:col-span-2" : ""}>
                  <RatingGroup
                    id={q.id}
                    text={q.text}
                    value={ratings[q.id]}
                    onChange={(val) => setRating(q.id, val)}
                  />
                </div>
              ))}
            </div>

            {/* Notes */}
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-secondary">
                ملاحظات إضافية <span className="font-normal text-secondary/40">(اختياري)</span>
              </span>
              <textarea
                name="notes"
                rows={3}
                className="w-full rounded-xl border border-secondary/15 bg-white p-3 text-sm text-secondary
                  placeholder:text-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                placeholder="شاركنا أي ملاحظات أو مقترحات لتحسين بيئة العمل..."
              />
            </label>

            <button
              type="submit"
              disabled={!allRated}
              className="btn btn-primary w-full rounded-full px-8 disabled:opacity-50 sm:w-auto"
            >
              إرسال الاستبيان
            </button>
          </form>
        )}
      </div>
    </SectionPage>
  );
};

export default StaffSatisfaction;
