'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import TWMark from '@/components/TWMark';

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink font-sans">
      <Nav />

      {/* Hero: laid out like the Facebook cover. Spaced name, short rule, the four words. */}
      <section className="px-8 pt-28 pb-32 max-w-5xl mx-auto border-b border-ink/10 text-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="mb-10">
          <TWMark size={64} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-semibold uppercase leading-[1.05] text-[clamp(1.9rem,5.6vw,4.6rem)] tracking-[0.16em] pl-[0.16em] md:whitespace-nowrap"
        >
          Timewalker Inc.<sup className="text-[0.22em] tracking-normal align-super ml-1 font-medium">™</sup>
        </motion.h1>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="block w-20 h-[3px] bg-ink mx-auto mt-10"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 uppercase font-medium text-ink/60 text-[clamp(0.85rem,1.8vw,1.15rem)] tracking-[0.32em] pl-[0.32em]"
        >
          Design.&nbsp; Build.&nbsp; Brand.&nbsp; Document.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base text-ink/70 leading-relaxed max-w-lg mx-auto mt-14"
        >
          Timewalker Inc. is a Florida-based holding company building a small
          family of ventures across design and construction, apparel, and
          media, each run with the same discipline and craft.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-10"
        >
          <Link
            href="/contact"
            className="text-sm font-medium px-7 py-3.5 bg-ink text-paper hover:bg-ink/80 transition-all duration-200"
          >
            Get in touch →
          </Link>
          <Link href="/about" className="text-sm text-ink/75 hover:text-ink transition border-b border-ink/30 pb-1">
            About the firm →
          </Link>
        </motion.div>
      </section>

      {/* Ventures */}
      <section className="px-8 py-24 max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <p className="text-xs tracking-widest uppercase text-ink/55 shrink-0">Ventures</p>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group bg-paper p-8 hover:bg-ink/[0.04] transition-all duration-300 hover:scale-[1.01]"
          >
            <p className="text-xs tracking-widest uppercase text-ink/55 mb-6">01</p>
            <h2 className="text-2xl font-semibold mb-4">Design & Construction</h2>
            <p className="text-sm text-ink/65 leading-relaxed mb-8">Residential and commercial design-build services. Florida CGC licensure in progress. First paid client target: early 2027.</p>
            <p className="text-xs text-ink/55 tracking-widest uppercase group-hover:text-ink/65 transition-colors">In progress →</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group bg-paper p-8 hover:bg-ink/[0.04] transition-all duration-300 hover:scale-[1.01]"
          >
            <p className="text-xs tracking-widest uppercase text-ink/55 mb-6">02</p>
            <h2 className="text-2xl font-semibold mb-4">Sherel & Shawnel</h2>
            <p className="text-sm text-ink/65 leading-relaxed mb-8">Custom apparel and merchandise. South Florida print studio. Manual press, fusion dryer, full production setup.</p>
            <p className="text-xs text-ink/55 tracking-widest uppercase group-hover:text-ink/65 transition-colors">Launching soon →</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group bg-paper p-8 hover:bg-ink/[0.04] transition-all duration-300 hover:scale-[1.01]"
          >
            <p className="text-xs tracking-widest uppercase text-ink/55 mb-6">03</p>
            <h2 className="text-2xl font-semibold mb-4">The Hustle Blueprint</h2>
            <p className="text-sm text-ink/65 leading-relaxed mb-8">Entrepreneurship, systems, and the build. Canon 5D Mark IV, RØDECaster Pro, full studio setup. Coming soon.</p>
            <p className="text-xs text-ink/55 tracking-widest uppercase group-hover:text-ink/65 transition-colors">Coming soon →</p>
          </motion.div>
        </div>

        <div className="mt-10">
          <Link href="/ventures" className="text-sm text-ink/70 hover:text-ink transition border-b border-ink/20 pb-1">
            More on each venture →
          </Link>
        </div>
      </section>

      {/* Approach */}
      <section className="px-8 py-24 max-w-5xl mx-auto border-t border-ink/10">
        <div className="flex items-center gap-4 mb-12">
          <p className="text-xs tracking-widest uppercase text-ink/55 shrink-0">Approach</p>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-widest uppercase text-ink/55 mb-4">Slow, on purpose</p>
            <p className="text-sm text-ink/65 leading-relaxed">
              We&apos;d rather build one venture properly than launch five
              half-finished. Every business under this roof gets the time it
              needs before it takes on clients.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs tracking-widest uppercase text-ink/55 mb-4">Hands on the work</p>
            <p className="text-sm text-ink/65 leading-relaxed">
              No outsourced production, no white-label shortcuts. The people
              who run Timewalker Inc. are the same people on the press, on
              site, and behind the camera.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-xs tracking-widest uppercase text-ink/55 mb-4">Built in Florida</p>
            <p className="text-sm text-ink/65 leading-relaxed">
              Based in Broward County, working across South Florida. We know
              the permitting, the climate, and the market we&apos;re building
              in.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-24 max-w-5xl mx-auto border-t border-ink/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
        >
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight max-w-md">
            Have a project, a question, or just want to know more?
          </h2>
          <Link
            href="/contact"
            className="text-sm px-6 py-3 border border-ink/40 hover:bg-ink hover:text-paper transition-all duration-200 shrink-0"
          >
            Get in touch →
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
