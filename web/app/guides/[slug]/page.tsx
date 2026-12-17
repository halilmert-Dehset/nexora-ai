import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, CheckCircle2, Info, Wrench } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { AdBanner } from '@/components/AdBanner';
import { GUIDES_BY_SLUG, GUIDE_SLUGS } from '@/lib/guides';

interface GuidePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES_BY_SLUG[slug];

  if (!guide) {
    return {
      title: 'Guide Not Found',
    };
  }

  const canonicalUrl = `https://nexora-ai-eosin-three.vercel.app/guides/${guide.slug}`;

  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: guide.title,
      description: guide.metaDescription,
      url: canonicalUrl,
      siteName: 'NEXORA AI',
      type: 'article',
      publishedTime: guide.publishedDate,
      modifiedTime: guide.updatedDate,
      authors: [guide.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.metaDescription,
    },
  };
}

export default async function GuideArticlePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = GUIDES_BY_SLUG[slug];

  if (!guide) {
    notFound();
  }

  const canonicalUrl = `https://nexora-ai-eosin-three.vercel.app/guides/${guide.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.publishedDate,
    dateModified: guide.updatedDate,
    author: {
      '@type': 'Organization',
      name: guide.author,
      url: 'https://nexora-ai-eosin-three.vercel.app/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'NEXORA AI',
      url: 'https://nexora-ai-eosin-three.vercel.app',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const relatedGuides = guide.relatedGuideSlugs
    .map((s) => GUIDES_BY_SLUG[s])
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <JsonLd data={articleSchema} />

      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/guides" className="inline-flex items-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 font-medium">
            <ArrowLeft className="w-4 h-4" /> All Guides
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium">
            <Link href="/" className="text-slate-300 hover:text-cyan-400 transition-colors">Tools Hub</Link>
            <Link href="/about" className="text-slate-300 hover:text-cyan-400 transition-colors">About</Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10 w-full flex-1">
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Guides', url: '/guides' },
            { name: guide.title, url: `/guides/${guide.slug}` },
          ]}
        />

        <article>
          {/* Article Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-0.5 rounded-full">
                {guide.category}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" /> {guide.readTimeMinutes} min read
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" /> Updated {guide.updatedDate}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              {guide.title}
            </h1>

            <p className="text-base text-slate-300 leading-relaxed">
              {guide.excerpt}
            </p>

            <div className="mt-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
              Written by <Link href="/about" className="text-cyan-400 hover:underline font-medium">{guide.author}</Link>
            </div>
          </header>

          {/* Key Takeaways Box */}
          <section className="mb-8 p-5 sm:p-6 rounded-2xl bg-slate-900/70 border border-cyan-500/20">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Key Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {guide.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <AdBanner slotId="guide-top-banner" format="horizontal" label="Advertisement" />

          {/* Main Article Sections */}
          <div className="space-y-10 mt-8">
            {guide.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {p}
                  </p>
                ))}

                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <ul className="space-y-2.5 pl-1 pt-1">
                    {section.bulletPoints.map((bp, bpIdx) => (
                      <li key={bpIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2.5" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-6 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <caption className="text-left px-4 py-3 text-xs font-semibold text-slate-400 border-b border-slate-800 bg-slate-900/80">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-950/60">
                          {section.table.headers.map((header, hIdx) => (
                            <th key={hIdx} className="px-4 py-3 font-bold text-slate-200 whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-900/40">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${
                                  cIdx === 0 ? 'font-semibold text-white' : 'text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <div className="p-4 sm:p-5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-100/90">
                    <div className="flex items-center gap-2 font-bold text-amber-300 mb-1.5">
                      <Info className="w-4 h-4 shrink-0" />
                      <span>{section.callout.title}</span>
                    </div>
                    <p className="leading-relaxed">{section.callout.body}</p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Companion Tool Card */}
          <section className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-1">
                <Wrench className="w-3.5 h-3.5" /> Interactive Companion Utility
              </span>
              <h3 className="text-base font-bold text-white">{guide.relatedTool.name}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
                {guide.relatedTool.description}
              </p>
            </div>
            <Link
              href={guide.relatedTool.href}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 transition-colors"
            >
              <span>Launch Tool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>

          <div className="mt-8">
            <AdBanner slotId="guide-bottom-banner" format="horizontal" label="Advertisement" />
          </div>

          {/* Related Guides */}
          {relatedGuides.length > 0 && (
            <section className="mt-12 pt-8 border-t border-slate-800">
              <h2 className="text-lg font-bold text-white mb-4">Continue Reading</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/guides/${rel.slug}`}
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block mb-1">
                      {rel.category} • {rel.readTimeMinutes} min read
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        © 2026 NEXORA AI • Technical Guides & Free Web Utilities
      </footer>
    </div>
  );
}
