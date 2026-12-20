import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Shared layout for the plain content pages (About, Contact, Privacy, Terms).
export default function PageShell({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main className="relative px-6 pt-40 pb-28">
        <div className="w-full max-w-3xl mx-auto">
          <span className="section-label">{label}</span>
          <h1 className="mt-5 text-4xl md:text-5xl font-bold text-white" style={{ letterSpacing: "-0.03em" }}>
            {title}
          </h1>
          {intro && (
            <p className="mt-6 text-lg text-slate-400" style={{ lineHeight: 1.7 }}>
              {intro}
            </p>
          )}
          <div className="mt-12 flex flex-col gap-10">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>
      <div className="flex flex-col gap-3 text-slate-400 text-[15px]" style={{ lineHeight: 1.75 }}>
        {children}
      </div>
    </section>
  );
}

export function ldScript(data: unknown) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
