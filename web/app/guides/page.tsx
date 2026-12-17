import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Calendar } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ALL_GUIDES } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Technical Guides & Practical Playbooks for Writing, SEO & Security',
  description: 'In-depth, researched guides covering Google SERP pixel widths, APA/MLA/Chicago style rules, college essay structure, password entropy, QR print sizing, and crypto math.',
  alternates: {
    canonical: '/guides',
  },
  openGraph: {
    title: 'Technical Guides & Playbooks | NEXORA AI',
    description: 'Practical educational articles on SEO, academic writing, cybersecurity, and digital productivity.',
    url: 'https://nexora-ai-eosin-three.vercel.app/guides',
    siteName: 'NEXORA AI',
    type: 'website',
  },
};

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'NEXORA AI Technical Guides & Playbooks',
  url: 'https://nexora-ai-eosin-three.vercel.app/guides',
  description: 'Educational guides on SEO, academic writing, cybersecurity, QR print standards, and financial literacy.',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: ALL_GUIDES.map((guide, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: guide.title,
      url: `https://nexora-ai-eosin-three.vercel.app/guides/${guide.slug}`,
    })),
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <JsonLd data={collectionSchema} />

      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to NEXORA Tools
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium">
            <Link href="/about" className="text-slate-300 hover:text-cyan-400 transition-colors">About</Link>
            <Link href="/contact" className="text-slate-300 hover:text-cyan-400 transition-colors">Contact</Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 w-full flex-1">
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Guides', url: '/guides' },
          ]}
        />

        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" /> Editorial Library
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-3 tracking-tight">
            Technical Guides & Practical Playbooks
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Researched, example-driven guides built to help writers, students, SEOs, and developers understand the underlying standards behind our browser utilities—from Google SERP pixel widths and APA/MLA capitalization to cryptographic password entropy and QR print math.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-0.5 rounded-full">
                    {guide.category}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {guide.readTimeMinutes} min read
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {guide.updatedDate}
                    </span>
                  </div>
                </div>

                <h2 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug mb-2">
                  <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {guide.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-0.5 transition-all"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={guide.relatedTool.href}
                  className="text-[11px] text-slate-400 hover:text-white transition-colors"
                >
                  Open Tool →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        © 2026 NEXORA AI • Technical Guides & Free Web Utilities
      </footer>
    </div>
  );
}
