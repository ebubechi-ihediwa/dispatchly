export default function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <section className="dispatch-page-bg py-20 px-6 text-center border-b border-white/10">
      <div className="max-w-3xl mx-auto">
        <p className="dispatch-label mb-4 justify-center">{eyebrow}</p>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
          {title}
        </h1>
        {body && <p className="text-lg text-gray-400 leading-relaxed">{body}</p>}
      </div>
    </section>
  );
}
