// The public holding page for timewalker.studio, laid out like the Facebook cover.
import type { Metadata } from "next";
import TWMark from "@/components/TWMark";

export const metadata: Metadata = {
  title: "Timewalker Inc. | Coming soon",
  description: "Design. Build. Brand. Document. A Florida holding company. New website coming soon.",
  robots: { index: true, follow: true },
};

export default function ComingSoon() {
  return (
    <main className="min-h-screen bg-paper text-ink flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <TWMark size={72} />
        <h1 className="mt-10 font-semibold uppercase leading-[1.05] text-[clamp(1.9rem,5.6vw,4.2rem)] tracking-[0.16em] pl-[0.16em] md:whitespace-nowrap">
          Timewalker Inc.<sup className="text-[0.22em] tracking-normal align-super ml-1 font-medium">™</sup>
        </h1>
        <span aria-hidden="true" className="block w-20 h-[3px] bg-ink mt-9" />
        <p className="mt-7 uppercase font-medium text-ink/60 text-[clamp(0.85rem,1.8vw,1.1rem)] tracking-[0.32em] pl-[0.32em]">
          Design.&nbsp; Build.&nbsp; Brand.&nbsp; Document.
        </p>
        <p className="mt-14 text-xs uppercase tracking-[0.3em] text-ink/55">New website coming soon</p>
        <p className="mt-4 text-base text-ink/75 max-w-md leading-relaxed">
          A Florida holding company building a small family of ventures in design and construction,
          apparel and media.
        </p>
        <a
          href="mailto:hello@timewalker.studio"
          className="mt-8 text-sm font-medium px-7 py-3.5 bg-ink text-paper hover:bg-ink/80 transition"
        >
          hello@timewalker.studio
        </a>
      </section>
      <footer className="px-6 py-6 border-t border-ink/10 text-center text-xs text-ink/55">
        © {new Date().getFullYear()} Timewalker Inc. · Broward County, Florida
      </footer>
    </main>
  );
}
