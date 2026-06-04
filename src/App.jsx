import { motion } from "framer-motion";
import { track } from "@vercel/analytics/react";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  ExternalLink,
  LifeBuoy,
  Mail,
  Sparkles
} from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  appStoreUrl,
  featureFlow,
  legalPages,
  navItems,
  productLoop,
  productModes,
  supportTopics,
  syncItems,
  trustNotes,
  worldPills
} from "./content.js";

const ease = [0.16, 1, 0.3, 1];
const EtherealScene = lazy(() => import("./EtherealScene.jsx"));

function trackAppCta(location) {
  track("Get Briefly Clicked", { location });
}

function SceneFallback() {
  return <div className="scene-fallback" />;
}

function DeferredScene() {
  const [canLoad, setCanLoad] = useState(false);

  useEffect(() => {
    const shouldUseFallback = window.matchMedia(
      "(max-width: 820px), (prefers-reduced-motion: reduce)"
    ).matches;

    if (shouldUseFallback) return;

    const schedule =
      window.requestIdleCallback ||
      ((callback) => window.setTimeout(callback, 360));
    const cancel =
      window.cancelIdleCallback ||
      ((id) => window.clearTimeout(id));
    const id = schedule(() => setCanLoad(true), { timeout: 2400 });

    return () => cancel(id);
  }, []);

  if (!canLoad) return <SceneFallback />;

  return (
    <Suspense fallback={<SceneFallback />}>
      <EtherealScene />
    </Suspense>
  );
}

function AppStoreButton({ compact = false, location = "site" }) {
  return (
    <a
      className={`primary-cta ${compact ? "compact" : ""}`}
      href={appStoreUrl}
      data-no-barba
      onClick={() => trackAppCta(location)}
    >
      <span>
        <small>iPhone app</small>
        Get Briefly
      </span>
      <ArrowRight size={18} />
    </a>
  );
}

function SiteNav({ page = "home" }) {
  return (
    <header className="site-nav" aria-label="Primary">
      <a className="brand-lockup" href="/" aria-label="Briefly home">
        <span className="brand-mark" aria-hidden="true">
          <img src="/assets/briefly-logo-mark.png" width="30" height="30" alt="" />
        </span>
        <span>Briefly</span>
      </a>
      <nav className="nav-links" aria-label="Site">
        {page === "home" ? (
          navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))
        ) : (
          <a href="/">Home</a>
        )}
        <a
          className="nav-download"
          href={appStoreUrl}
          data-no-barba
          onClick={() => trackAppCta(`nav_${page}`)}
        >
          Get app
        </a>
      </nav>
    </header>
  );
}

function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 34, filter: "blur(9px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Component>
  );
}

function ProductPhone({ activeMode }) {
  const Icon = activeMode.icon;

  return (
    <motion.div
      className="product-phone"
      style={{ "--mode": activeMode.color, "--mode-glow": activeMode.glow }}
      initial={{ opacity: 0, y: 28, rotateX: 7, rotateY: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: -6 }}
      transition={{ duration: 1, ease }}
    >
      <div className="phone-glass" />
      <div className="phone-topbar">
        <img src="/assets/briefly-logo-mark.png" width="42" height="42" alt="" />
        <span>Briefly</span>
        <Sparkles size={18} />
      </div>
      <div className="phone-tabs">
        {productModes.map((mode) => {
          const ModeIcon = mode.icon;
          const selected = mode.key === activeMode.key;
          return (
            <span key={mode.key} className={selected ? "selected" : ""}>
              <ModeIcon size={14} />
              {mode.label}
            </span>
          );
        })}
      </div>
      <motion.article
        key={activeMode.key}
        className="phone-main-panel"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="mode-orb">
          <Icon size={26} />
        </div>
        <span className="mode-title">{activeMode.title}</span>
        <h2>{activeMode.headline}</h2>
        <p>{activeMode.detail}</p>
        <div className="mode-meta">
          {activeMode.meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </motion.article>
      <div className="phone-preview-stack">
        {activeMode.preview.map((item, index) => (
          <motion.div
            key={`${activeMode.key}-${item.label}`}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease, delay: index * 0.06 }}
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small>{item.detail}</small>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function ModeSwitcher({ active, setActive }) {
  return (
    <div className="mode-switcher" aria-label="Briefly product areas">
      {productModes.map((mode) => {
        const Icon = mode.icon;
        const selected = active.key === mode.key;
        return (
          <button
            key={mode.key}
            type="button"
            className={selected ? "selected" : ""}
            style={{ "--mode": mode.color, "--mode-glow": mode.glow }}
            onClick={() => setActive(mode)}
          >
            <Icon size={18} />
            <span>{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Hero() {
  const [active, setActive] = useState(productModes[0]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => {
        const index = productModes.findIndex((mode) => mode.key === current.key);
        return productModes[(index + 1) % productModes.length];
      });
    }, 3600);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="scene-layer" aria-hidden="true">
        <DeferredScene />
      </div>
      <div className="light-script" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 42, filter: "blur(18px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease }}
        >
          <h1>Briefly</h1>
          <p className="hero-line">
            Understand your day across news, sports, jobs, and books.
          </p>
          <p className="hero-body">
            AI summaries, live context, job matches, reading goals, and saved
            knowledge in one cinematic iPhone app.
          </p>
          <div className="hero-actions">
            <AppStoreButton location="hero" />
            <a className="ghost-action" href="#experience">
              Explore the app
              <ArrowRight size={18} />
            </a>
          </div>
          <div className="world-strip" aria-label="Briefly areas">
            {worldPills.map((pill) => {
              const Icon = pill.icon;
              return (
                <span key={pill.label}>
                  <Icon size={16} />
                  {pill.label}
                </span>
              );
            })}
          </div>
        </motion.div>
        <div className="hero-product">
          <ProductPhone activeMode={active} />
          <ModeSwitcher active={active} setActive={setActive} />
        </div>
      </div>
    </section>
  );
}

function ProductLoopSection() {
  return (
    <section className="loop-section section-wrap">
      <Reveal className="loop-lead">
        <h2>One calm place for the things you actually check.</h2>
        <p>
          Briefly is built around the daily loop: understand the day, ask for
          context, act on opportunities, and return to what you saved.
        </p>
      </Reveal>
      <div className="loop-grid">
        {productLoop.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal
              key={item.title}
              as="article"
              className="loop-item"
              delay={index * 0.06}
            >
              <span className="loop-number">0{index + 1}</span>
              <Icon size={22} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function ExperienceSection() {
  const [active, setActive] = useState(productModes[2]);
  const activeIndex = useMemo(
    () => productModes.findIndex((mode) => mode.key === active.key),
    [active]
  );

  return (
    <section id="experience" className="experience-section section-wrap">
      <Reveal className="section-heading">
        <h2>The app shifts with whatever you need next.</h2>
        <p>
          Briefly is not a feed. It is a set of focused surfaces that move from
          daily context to action without making you start over.
        </p>
      </Reveal>
      <div className="experience-grid">
        <Reveal className="experience-list" delay={0.08}>
          {productModes.map((mode, index) => {
            const Icon = mode.icon;
            const selected = mode.key === active.key;
            return (
              <button
                key={mode.key}
                className={selected ? "selected" : ""}
                style={{ "--mode": mode.color, "--mode-glow": mode.glow }}
                type="button"
                onClick={() => setActive(mode)}
              >
                <span className="mode-index">0{index + 1}</span>
                <span className="mode-icon">
                  <Icon size={20} />
                </span>
                <span>
                  <strong>{mode.label}</strong>
                  <small>{mode.title}</small>
                </span>
                <ChevronRight size={18} />
              </button>
            );
          })}
        </Reveal>
        <Reveal className="cinema-panel" delay={0.16}>
          <div className="panel-orbit" style={{ "--active-index": activeIndex }}>
            {productModes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <span
                  key={mode.key}
                  className={mode.key === active.key ? "active" : ""}
                  style={{ "--mode": mode.color, "--i": index }}
                >
                  <Icon size={18} />
                </span>
              );
            })}
          </div>
          <motion.div
            key={active.key}
            className="cinema-content"
            style={{ "--mode": active.color, "--mode-glow": active.glow }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <span>{active.title}</span>
            <h3>{active.headline}</h3>
            <p>{active.detail}</p>
            <div>
              {active.meta.map((item) => (
                <b key={item}>{item}</b>
              ))}
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function FeatureFlow() {
  return (
    <section className="flow-section section-wrap">
      {featureFlow.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Reveal
            key={feature.title}
            as="article"
            className="flow-item"
            delay={index * 0.06}
          >
            <span>
              <Icon size={24} />
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
          </Reveal>
        );
      })}
    </section>
  );
}

function SyncSection() {
  return (
    <section id="sync" className="sync-section section-wrap">
      <Reveal className="sync-copy">
        <h2>Saved once. Restored everywhere.</h2>
        <p>
          The things users care about should not disappear after a logout,
          reinstall, or device change. Briefly keeps the important parts tied to
          the account.
        </p>
      </Reveal>
      <Reveal className="sync-rail" delay={0.12}>
        {syncItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <span key={item.label} style={{ "--delay": `${index * 0.08}s` }}>
              <Icon size={18} />
              {item.label}
            </span>
          );
        })}
      </Reveal>
      <Reveal className="trust-ledger" delay={0.18}>
        {trustNotes.map((note) => (
          <article key={note.label}>
            <span>{note.label}</span>
            <p>{note.value}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}

function ReadingSection() {
  return (
    <section className="reading-section section-wrap">
      <Reveal className="reading-card">
        <div>
          <BookOpen size={32} />
          <h2>Reading goals without manual tracking.</h2>
          <p>
            Open the reader or preview, and Briefly can count the session. Close
            it, and the timer stops. Daily, weekly, monthly, and overall time
            stay visible.
          </p>
        </div>
        <div className="reading-meter" aria-hidden="true">
          <span>Daily reading</span>
          <strong>30m</strong>
          <div>
            <i />
          </div>
          <small>Week 2h 10m</small>
          <small>Month 9h 40m</small>
          <small>Overall 38h</small>
        </div>
      </Reveal>
    </section>
  );
}

function DownloadSection() {
  return (
    <section className="download-section section-wrap">
      <Reveal className="download-band">
        <img
          src="/assets/briefly-logo-mark.png"
          width="86"
          height="86"
          alt=""
          aria-hidden="true"
        />
        <div>
          <h2>Bring the whole day into focus.</h2>
          <p>
            Get Briefly on iPhone and build a calmer daily loop around what
            matters.
          </p>
        </div>
        <AppStoreButton compact location="download_band" />
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand-lockup small" href="/">
        <span className="brand-mark" aria-hidden="true">
          <img src="/assets/briefly-logo-mark.png" width="30" height="30" alt="" />
        </span>
        <span>Briefly</span>
      </a>
      <div>
        <a href="/support">Support</a>
        <span aria-hidden="true">/</span>
        <a href="/privacy">Privacy</a>
        <span aria-hidden="true">/</span>
        <a href="/terms">Terms</a>
        <span aria-hidden="true">/</span>
        <a
          href={appStoreUrl}
          data-no-barba
          onClick={() => trackAppCta("footer")}
        >
          iPhone app
        </a>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <div className="site-page home-page">
      <SiteNav page="home" />
      <Hero />
      <ProductLoopSection />
      <ExperienceSection />
      <FeatureFlow />
      <SyncSection />
      <ReadingSection />
      <DownloadSection />
      <Footer />
    </div>
  );
}

function SupportPage() {
  return (
    <div className="site-page support-page">
      <div className="support-scene" aria-hidden="true">
        <DeferredScene />
      </div>
      <SiteNav page="support" />
      <section className="support-hero section-wrap">
        <Reveal>
          <h1>Support</h1>
          <p>
            Help with accounts, saved content, app access, reading goals, and
            App Store billing for Briefly.
          </p>
          <div className="support-actions">
            <a
              className="ghost-action solid"
              href={appStoreUrl}
              data-no-barba
              onClick={() => trackAppCta("support_hero")}
            >
              Get Briefly
              <ExternalLink size={18} />
            </a>
            <a className="ghost-action" href="/">
              Back home
              <ArrowRight size={18} />
            </a>
          </div>
        </Reveal>
      </section>
      <section className="support-topic-grid section-wrap">
        {supportTopics.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <Reveal
              key={topic.title}
              as="article"
              className="support-topic"
              delay={index * 0.04}
            >
              <span>
                <Icon size={24} />
              </span>
              <h2>{topic.title}</h2>
              <p>{topic.body}</p>
            </Reveal>
          );
        })}
      </section>
      <section className="support-contact section-wrap">
        <Reveal className="support-contact-panel">
          <LifeBuoy size={30} />
          <div>
            <h2>Still need help?</h2>
            <p>
              Use the developer support option on the App Store listing so the
              request stays connected to the live app.
            </p>
          </div>
          <a
            className="ghost-action solid"
            href={appStoreUrl}
            data-no-barba
            onClick={() => trackAppCta("support_contact")}
          >
            <Mail size={18} />
            App Store support
          </a>
        </Reveal>
      </section>
      <Footer />
    </div>
  );
}

function LegalPage({ kind }) {
  const page = legalPages[kind] || legalPages.privacy;

  return (
    <div className="site-page support-page legal-page">
      <div className="support-scene" aria-hidden="true">
        <DeferredScene />
      </div>
      <SiteNav page={kind} />
      <section className="support-hero legal-hero section-wrap">
        <Reveal>
          <span className="legal-eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="support-actions">
            <a className="ghost-action solid" href="/support">
              Contact support
              <ArrowRight size={18} />
            </a>
            <a className="ghost-action" href="/">
              Back home
              <ArrowRight size={18} />
            </a>
          </div>
        </Reveal>
      </section>
      <section className="legal-layout section-wrap">
        <Reveal as="aside" className="legal-rail">
          <span>Briefly</span>
          <strong>{page.title}</strong>
          <p>
            Clear public policy language for the app, website, account sync,
            saved content, and reading progress.
          </p>
        </Reveal>
        <div className="legal-document">
          {page.sections.map((section, index) => (
            <Reveal
              key={section.title}
              as="article"
              className="legal-section"
              delay={index * 0.03}
            >
              <span>0{index + 1}</span>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default function App({ page }) {
  if (page === "support") return <SupportPage />;
  if (page === "privacy" || page === "terms") {
    return <LegalPage kind={page} />;
  }
  return <HomePage />;
}
