import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Shield, Cpu, BookOpen, CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'About NEXORA AI - Mission, Privacy Architecture & Editorial Standards',
  description: 'Learn about NEXORA AI, our client-side privacy architecture, editorial standards for technical guides, and our mission to build fast, free web utilities.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About NEXORA AI - Mission & Editorial Standards',
    description: 'Privacy-first browser utilities and practical technical guides for writers, students, marketers, and developers.',
    url: 'https://nexora-ai-eosin-three.vercel.app/about',
    siteName: 'NEXORA AI',
    type: 'website',
  },
};

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About NEXORA AI',
  url: 'https://nexora-ai-eosin-three.vercel.app/about',
  description: 'NEXORA AI builds privacy-first browser utilities and publishes practical educational guides for writers, students, marketers, and developers.',
  mainEntity: {
    '@type': 'Organization',
    name: 'NEXORA AI',
    url: 'https://nexora-ai-eosin-three.vercel.app',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      <JsonLd data={aboutSchema} />

      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to NEXORA AI
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium">
            <Link href="/guides" className="text-slate-300 hover:text-cyan-400 transition-colors">Guides</Link>
            <Link href="/contact" className="text-slate-300 hover:text-cyan-400 transition-colors">Contact</Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10 w-full flex-1">
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'About', url: '/about' },
          ]}
        />

        <div className="mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
            About the Platform
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-4 tracking-tight">
            Built for Fast, Private, Distraction-Free Web Workflows
          </h1>
          <p className="text-base text-slate-400 leading-relaxed max-w-3xl">
            NEXORA AI is an independent web utility and educational publishing platform created to solve everyday writing, SEO, formatting, security, and calculation tasks directly inside the browser—without paywalls, mandatory sign-ups, or invasive data collection.
          </p>
        </div>

        <div className="space-y-8">
          {/* Core Principles */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 w-fit mb-3">
                <Shield className="w-5 h-5" />
              </div>
              <h2 className="text-sm font-bold text-white mb-2">Client-Side Privacy First</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your essays, passwords, QR payloads, and trade simulations stay in your browser. Calculations execute locally via JavaScript and Web Crypto APIs rather than storing drafts on remote servers.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 w-fit mb-3">
                <Cpu className="w-5 h-5" />
              </div>
              <h2 className="text-sm font-bold text-white mb-2">Transparent Methodology</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every calculator and formatter clearly states its underlying assumptions—whether it is 250 words per double-spaced page, pixel-based Google SERP truncation, or 130–260 WPM reading benchmarks.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 w-fit mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-sm font-bold text-white mb-2">Actionable Technical Guides</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tools alone are not enough. Our editorial library pairs each utility with researched documentation covering style manuals (APA, MLA, Chicago), admissions rules, cryptographic entropy, and SEO mechanics.
              </p>
            </div>
          </section>

          {/* Editorial Standards */}
          <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-white">Our Editorial & Accuracy Standards</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              We publish long-form technical guides alongside our tools so visitors understand both the &ldquo;how&rdquo; and the &ldquo;why&rdquo; behind each workflow. Every article published in the NEXORA AI Guide Library follows four strict editorial rules:
            </p>
            <ul className="space-y-3 text-sm text-slate-300 pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Verified Primary Standards:</strong> Style and admissions guidelines reference official sources such as APA 7th Edition, MLA 9th Edition, The Chicago Manual of Style, Common App, and Google Search Central documentation.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">No Exaggerated Claims:</strong> We explicitly state technical limitations—such as why Google rewrites meta descriptions, why page counts vary by typeface, and why automated case converters require human review for proper nouns.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Clear Risk Disclosures:</strong> Financial utilities like our Crypto ROI Calculator are strictly educational simulation tools and never constitute investment or trading advice.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Regular Updates:</strong> Guides and tool thresholds are periodically reviewed to remain aligned with current admissions cycles, search engine behavior, and web standards.</span>
              </li>
            </ul>
          </section>

          {/* Who Uses NEXORA AI */}
          <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-white">Who We Build For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <h3 className="font-bold text-white mb-1">Students & Researchers</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Checking Common App 650-word boundaries, estimating double-spaced MLA/APA page counts, and formatting bibliography titles accurately.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <h3 className="font-bold text-white mb-1">Content Marketers & SEOs</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Previewing desktop and mobile SERP snippet widths, pacing long-form blog posts for target reading times, and organizing YouTube metadata.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <h3 className="font-bold text-white mb-1">Developers & Security-Minded Users</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Generating high-entropy local passwords with zero server transmission, creating permanent QR codes, and converting text identifiers into camelCase or snake_case.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <h3 className="font-bold text-white mb-1">Public Speakers & Presenters</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Timing keynote scripts, webinar outlines, and podcast segments using realistic 130 WPM spoken delivery benchmarks.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Links */}
          <section className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-white">Explore Our Library & Tools</h2>
              <p className="text-xs text-slate-400 mt-1">
                Read our in-depth technical guides or jump directly into any browser utility.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" /> Read Guides
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" /> Contact Us <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        © 2026 NEXORA AI • Privacy-First Web Utilities & Guides
      </footer>
    </div>
  );
}
