"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/content";

export function Footer() {
  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new Event("productflow:replay-intro"));
  };

  return (
    <footer className="border-t border-white/10 bg-[#050506] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="text-base font-medium tracking-tight text-white">
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
              {SITE_CONFIG.positioning}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2 text-xs text-white transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <span>{SITE_CONFIG.telegramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleReplayIntro}
                className="text-xs text-white/45 transition-colors hover:text-white"
              >
                Replay neural intro
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-xs font-medium text-white/40">Services</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <Link href="/services" className="transition-colors hover:text-white">
                    All Services
                  </Link>
                </li>
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={service.href}
                      className="transition-colors hover:text-white"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium text-white/40">Platform</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <Link href="/solutions" className="transition-colors hover:text-white">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/workflow" className="transition-colors hover:text-white">
                    Interactive Workflow
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="transition-colors hover:text-white">
                    Projects & Blueprints
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-white">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium text-white/40">Connect</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Contact Form
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Telegram {SITE_CONFIG.telegramHandle}
                  </a>
                </li>
                <li>
                  <Link href="/privacy" className="transition-colors hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Engineering digital systems, automation, and AI infrastructure.</p>
        </div>
      </div>
    </footer>
  );
}
