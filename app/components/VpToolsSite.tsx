"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CarFront,
  CircleDot,
  Facebook,
  Fuel,
  Instagram,
  Linkedin,
  Menu,
  Plane,
  RefreshCw,
  ScanLine,
  Settings2,
  Tractor,
  X,
  Zap,
} from "lucide-react";
import {
  trackNewsletterSubscribe,
  trackQuoteCtaClick,
} from "@/app/utils/analytics";

const HERO_IMAGES = [
  "https://images.pexels.com/photos/8956445/pexels-photo-8956445.jpeg",
  "https://images.pexels.com/photos/12951631/pexels-photo-12951631.jpeg",
];

function PillArrowSvg() {
  return (
    <svg viewBox="0 0 16 12" fill="none">
      <path
        d="M1 6H14M9 1L14 6L9 11"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function VpToolsSite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [contactPressed, setContactPressed] = useState(false);
  const [heroPressed, setHeroPressed] = useState(false);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [footerStatus, setFooterStatus] = useState("");

  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const desktopToggleRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const currentYear = new Date().getFullYear();

  // Release pill button press state on pointerup/cancel
  useEffect(() => {
    const release = () => {
      setContactPressed(false);
      setHeroPressed(false);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  // Outside click and Escape key handling for dropdowns & mobile nav
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(target)
      ) {
        setDesktopDropdownOpen(false);
      }
      if (
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(target)
      ) {
        setMobileDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (desktopDropdownOpen) {
        setDesktopDropdownOpen(false);
        desktopToggleRef.current?.focus();
      } else if (mobileDropdownOpen) {
        setMobileDropdownOpen(false);
        mobileToggleRef.current?.focus();
      } else if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [desktopDropdownOpen, mobileDropdownOpen, mobileMenuOpen]);

  // IntersectionObserver scroll reveal animations
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const revealTargets = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reducedMotion.matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.09 }
      );
      revealTargets.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      revealTargets.forEach((el) => el.classList.add("visible"));
    }
  }, []);

  // Hero background photo crossfade
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveHeroSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const handleHeaderQuoteClick = () => {
    trackQuoteCtaClick("header");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  };

  const handleNewsletterSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    const input = emailInputRef.current;
    if (input && !input.checkValidity()) {
      setFooterStatus("Enter a valid email address.");
      input.focus();
      return;
    }

    setSubmitting(true);
    setFooterStatus("Submitting…");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (response.ok && data.ok) {
        setFooterStatus(data.message || "Thanks — you’re on the updates list.");
        setEmail("");
        trackNewsletterSubscribe();
      } else {
        setFooterStatus(
          data.message ||
            "Could not confirm your signup. Please refresh before trying again."
        );
      }
    } catch {
      setFooterStatus(
        "Could not confirm your signup. Please refresh before trying again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const closeMobileNav = () => {
    setMobileMenuOpen(false);
    setMobileDropdownOpen(false);
  };

  return (
    <>
      <header id="site-header" className="site-header">
        <div className="wrap header-inner">
          <a
            className="brand"
            href="#top"
            aria-label="VP Tools, back to top"
          >
            <img
              id="header-brand-logo"
              className="brand-logo"
              src="/vp-tools-logo.svg"
              alt="VP Tools — Quality Speed Confidence"
              width={154}
              height={55}
            />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#top">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#products">PRODUCTS</a>
            <a href="#facilities">FACILITIES</a>
            <a href="#publications">PUBLICATIONS</a>
            <a href="#contact">CONTACT</a>
            <div
              ref={desktopDropdownRef}
              className={`nav-dropdown${desktopDropdownOpen ? " open" : ""}`}
              id="desktop-certificates-dropdown"
              onBlur={(e) => {
                if (
                  desktopDropdownRef.current &&
                  !desktopDropdownRef.current.contains(
                    e.relatedTarget as Node | null
                  )
                ) {
                  setDesktopDropdownOpen(false);
                }
              }}
            >
              <button
                ref={desktopToggleRef}
                id="desktop-certificates-toggle"
                className="nav-dropdown-toggle"
                type="button"
                aria-expanded={desktopDropdownOpen}
                aria-controls="desktop-certificates-panel"
                onClick={() => setDesktopDropdownOpen((prev) => !prev)}
              >
                CERTIFICATES
              </button>
              <div
                id="desktop-certificates-panel"
                className="nav-dropdown-panel"
              >
                <a
                  href="#certificates"
                  onClick={() => setDesktopDropdownOpen(false)}
                >
                  Certificates
                </a>
              </div>
            </div>
          </nav>

          <button
            id="contactButton"
            className={`navbar-contact-button${
              contactPressed ? " is-pressed" : ""
            }`}
            type="button"
            aria-label="Contact us"
            onPointerDown={() => setContactPressed(true)}
            onPointerLeave={() => setContactPressed(false)}
            onClick={handleHeaderQuoteClick}
          >
            <span className="navbar-contact-button__label">GET A QUOTE</span>
            <span className="navbar-contact-button__arrow" aria-hidden="true">
              <PillArrowSvg />
            </span>
          </button>

          <button
            ref={menuToggleRef}
            id="menu-toggle"
            className="menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="mobile-nav"
          className={`mobile-nav${mobileMenuOpen ? " open" : ""}`}
          aria-label="Mobile navigation"
        >
          <a href="#top" onClick={closeMobileNav}>
            HOME
          </a>
          <a href="#about" onClick={closeMobileNav}>
            ABOUT
          </a>
          <a href="#products" onClick={closeMobileNav}>
            PRODUCTS
          </a>
          <a href="#facilities" onClick={closeMobileNav}>
            FACILITIES
          </a>
          <a href="#publications" onClick={closeMobileNav}>
            PUBLICATIONS
          </a>
          <a href="#contact" onClick={closeMobileNav}>
            CONTACT
          </a>
          <div
            ref={mobileDropdownRef}
            className={`mobile-dropdown${mobileDropdownOpen ? " open" : ""}`}
            id="mobile-certificates-dropdown"
            onBlur={(e) => {
              if (
                mobileDropdownRef.current &&
                !mobileDropdownRef.current.contains(
                  e.relatedTarget as Node | null
                )
              ) {
                setMobileDropdownOpen(false);
              }
            }}
          >
            <button
              ref={mobileToggleRef}
              id="mobile-certificates-toggle"
              className="nav-dropdown-toggle"
              type="button"
              aria-expanded={mobileDropdownOpen}
              aria-controls="mobile-certificates-panel"
              onClick={() => setMobileDropdownOpen((prev) => !prev)}
            >
              CERTIFICATES
            </button>
            <div
              id="mobile-certificates-panel"
              className="nav-dropdown-panel"
            >
              <a href="#certificates" onClick={closeMobileNav}>
                Certificates
              </a>
            </div>
          </div>
          <a
            className="button"
            href="mailto:enquiry@vptools.in?subject=VP%20Tools%20Enquiry"
            onClick={closeMobileNav}
          >
            Request an enquiry <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="top">
        <section id="hero" className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="hero-copy reveal">
              <div>
                <div className="eyebrow">VP Tools · Established 2009</div>
                <h1 id="hero-title" className="display">
                  Precision tools for
                  <br />
                  <em>demanding applications</em>
                </h1>
              </div>
              <div className="hero-side">
                <div className="hero-side-label">
                  VP Tools / Kolhapur, India
                </div>
                <p className="hero-description">
                  Solid-carbide and indexable cutting tools, backed by tool
                  design, grinding and inspection for practical machining needs.
                </p>
                <div className="hero-actions">
                  <a
                    id="hero-products-button"
                    className={`navbar-contact-button${
                      heroPressed ? " is-pressed" : ""
                    }`}
                    href="#products"
                    onPointerDown={() => setHeroPressed(true)}
                    onPointerLeave={() => setHeroPressed(false)}
                    onClick={() => trackQuoteCtaClick("hero")}
                  >
                    <span className="navbar-contact-button__label">
                      Explore our products
                    </span>
                    <span
                      className="navbar-contact-button__arrow"
                      aria-hidden="true"
                    >
                      <PillArrowSvg />
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-bottom">
              <span>Established 2009</span>
              <span>Kolhapur, India</span>
            </div>
          </div>
        </section>

        <div
          id="hero-visual"
          className="hero-visual"
          aria-label="Illustrative industrial machining photography"
        >
          <div className="hero-images" aria-hidden="true">
            <img
              id="hero-image"
              className={`hero-photo${activeHeroSlide === 0 ? " active" : ""}`}
              src={HERO_IMAGES[0]}
              alt=""
            />
            <img
              id="hero-image-secondary"
              className={`hero-photo${activeHeroSlide === 1 ? " active" : ""}`}
              src={HERO_IMAGES[1]}
              alt=""
              loading="lazy"
            />
          </div>
          <div className="hero-shade"></div>
          <div className="visual-overlay">
            <div className="visual-caption">
              VP Tools / Cutting applications
              <strong>Built for the work behind every cut.</strong>
            </div>
            <a className="visual-action" href="#contact">
              Contact VP Tools <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <section
          id="about"
          className="section-pad"
          aria-labelledby="about-title"
        >
          <div className="wrap">
            <div className="intro">
              <div className="reveal">
                <div className="eyebrow">01 / About VP Tools</div>
                <h2 id="about-title" className="display section-title">
                  Built around
                  <br />
                  the cut.
                </h2>
              </div>
              <div className="intro-right reveal">
                <p className="body-copy">
                  VP Tools is a cutting-tool manufacturer based in Kolhapur,
                  India. Established in 2009, the company works across
                  solid-carbide round tools, indexable tooling, carbide-tool
                  manufacturing and tool reconditioning.
                </p>
                <p className="body-copy">
                  From tool design through production and inspection, the focus
                  is on tooling for practical machining applications.
                </p>
                <a className="arrow-link" href="#facilities">
                  Explore our capabilities <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="stat-strip reveal" aria-label="Company highlights">
              <div className="stat-item">
                <span className="stat-value">
                  <span id="established-year">2009</span>
                </span>
                <span className="stat-label">Year established</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">Kolhapur</span>
                <span className="stat-label">Company base</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">Tooling</span>
                <span className="stat-label">Manufacturing focus</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="section-pad"
          aria-labelledby="products-title"
        >
          <div className="wrap">
            <div className="section-heading-row reveal">
              <div>
                <div className="eyebrow">02 / Products &amp; services</div>
                <h2 id="products-title" className="display section-title">
                  Tools for
                  <br />
                  what&apos;s next.
                </h2>
              </div>
              <p className="body-copy">
                A focused range of cutting tools and support for drilling,
                milling, grooving and slotting applications.
              </p>
            </div>
            <div className="services-grid">
              <article className="service-card reveal">
                <CircleDot className="service-icon" aria-hidden="true" />
                <span className="service-num">01 / TOOLING</span>
                <h3>Solid-carbide round tools</h3>
                <p>Cutting-tool options for precision machining applications.</p>
                <ArrowUpRight className="card-arrow" aria-hidden="true" />
              </article>
              <article className="service-card reveal">
                <ScanLine className="service-icon" aria-hidden="true" />
                <span className="service-num">02 / TOOLING</span>
                <h3>Indexable tooling</h3>
                <p>
                  Including product areas such as boring bars, U-drills and
                  milling cutters.
                </p>
                <ArrowUpRight className="card-arrow" aria-hidden="true" />
              </article>
              <article className="service-card reveal">
                <RefreshCw className="service-icon" aria-hidden="true" />
                <span className="service-num">03 / SERVICE</span>
                <h3>Tool reconditioning</h3>
                <p>
                  Support for extending the useful life of suitable cutting
                  tools.
                </p>
                <ArrowUpRight className="card-arrow" aria-hidden="true" />
              </article>
            </div>
          </div>
        </section>

        <section
          id="facilities"
          className="capabilities"
          aria-labelledby="facilities-title"
        >
          <div className="cap-image-wrap">
            <img
              id="facilities-image"
              className="cap-image"
              src="https://images.pexels.com/photos/12951631/pexels-photo-12951631.jpeg"
              alt="Metal cutting equipment in an industrial workshop"
              loading="lazy"
            />
            <span className="image-caption">
              Illustrative stock photography · not a VP Tools facility
            </span>
          </div>
          <div className="cap-content reveal">
            <div className="eyebrow">03 / Manufacturing capabilities</div>
            <h2 id="facilities-title" className="display section-title">
              Made with
              <br />
              intent.
            </h2>
            <p className="body-copy">
              Publicly described capabilities include tool design, production,
              rough grinding, five-axis grinding and inspection. Equipment
              references include ANCA, Walter and Zoller machines.
            </p>
            <ul className="cap-list">
              <li>
                <span>01</span>Tool design &amp; production
              </li>
              <li>
                <span>02</span>Rough &amp; five-axis grinding
              </li>
              <li>
                <span>03</span>Inspection
              </li>
            </ul>
          </div>
        </section>

        <section
          id="industries"
          className="section-pad"
          aria-labelledby="industries-title"
        >
          <div className="wrap">
            <div className="section-heading-row reveal">
              <div>
                <div className="eyebrow">04 / Industries</div>
                <h2 id="industries-title" className="display section-title">
                  Across the
                  <br />
                  industries.
                </h2>
              </div>
              <p className="body-copy">
                Tooling for a breadth of sectors where reliable machining
                matters.
              </p>
            </div>
            <div className="industry-grid">
              <div className="industry reveal">
                <Plane aria-hidden="true" />
                <strong>Aerospace</strong>
              </div>
              <div className="industry reveal">
                <CarFront aria-hidden="true" />
                <strong>Automotive</strong>
              </div>
              <div className="industry reveal">
                <Zap aria-hidden="true" />
                <strong>Power</strong>
              </div>
              <div className="industry reveal">
                <Fuel aria-hidden="true" />
                <strong>Oil &amp; gas</strong>
              </div>
              <div className="industry reveal">
                <Tractor aria-hidden="true" />
                <strong>Agricultural equipment</strong>
              </div>
              <div className="industry reveal">
                <Settings2 aria-hidden="true" />
                <strong>General engineering</strong>
              </div>
            </div>
          </div>
        </section>

        <section
          id="segments"
          className="featured section-pad"
          aria-labelledby="segments-title"
        >
          <div className="wrap">
            <div className="featured-head reveal">
              <div>
                <div className="eyebrow">05 / Product segments</div>
                <h2 id="segments-title" className="display section-title">
                  A closer look.
                </h2>
              </div>
              <a
                className="arrow-link"
                href="mailto:enquiry@vptools.in?subject=Product%20Enquiry"
              >
                Enquire about tooling <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="featured-grid">
              <article className="product-card reveal">
                <div className="product-image-box">
                  <img
                    id="solid-carbide-image"
                    src="https://images.pexels.com/photos/48816/drill-milling-milling-machine-drilling-48816.jpeg"
                    alt="Close-up of a spiral metal drill bit"
                    loading="lazy"
                  />
                </div>
                <div className="product-meta">
                  <small>01 / Product category</small>
                  <h3>Solid-carbide tools</h3>
                </div>
              </article>
              <article className="product-card reveal">
                <div className="product-image-box">
                  <img
                    id="indexable-image"
                    src="https://images.pexels.com/photos/48799/drill-milling-milling-machine-drilling-48799.jpeg"
                    alt="Cutting head for metal machining"
                    loading="lazy"
                  />
                </div>
                <div className="product-meta">
                  <small>02 / Product category</small>
                  <h3>Indexable tools</h3>
                </div>
              </article>
              <article className="product-card reveal">
                <div className="product-image-box">
                  <img
                    id="application-image"
                    src="https://images.pexels.com/photos/51320/drill-milling-milling-machine-drilling-51320.jpeg"
                    alt="Metal drill bits arranged in a workshop"
                    loading="lazy"
                  />
                </div>
                <div className="product-meta">
                  <small>03 / Applications</small>
                  <h3>Drilling &amp; milling</h3>
                </div>
              </article>
            </div>
            <p className="product-disclaimer">
              Images are illustrative stock photography, not verified VP Tools
              products.
            </p>
          </div>
        </section>

        <section
          id="projects"
          className="projects section-pad"
          aria-labelledby="projects-title"
        >
          <div className="wrap project-layout">
            <div className="reveal">
              <div className="eyebrow">06 / Application focus</div>
              <h2 id="projects-title" className="display section-title">
                The work
                <br />
                behind the work.
              </h2>
              <p
                id="project-description"
                className="body-copy"
                aria-live="polite"
              >
                Explore the cutting applications supported by VP Tools&apos;
                product range. These are application areas, not customer case
                studies or performance claims.
              </p>
              <a
                className="arrow-link"
                href="mailto:enquiry@vptools.in?subject=Discuss%20an%20Application"
              >
                Discuss an application <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="project-visual">
              <img
                id="project-image"
                src="https://images.pexels.com/photos/28752153/pexels-photo-28752153.jpeg"
                alt="Close-up of machined metal components, illustrative stock photography"
                loading="lazy"
              />
              <div className="project-caption">
                <small>Application area · illustrative imagery</small>
                <strong id="project-name">Drilling</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className="section-pad" aria-labelledby="why-title">
          <div className="wrap why-grid">
            <div className="why-copy reveal">
              <div className="eyebrow">07 / Why VP Tools</div>
              <h2 id="why-title" className="display section-title">
                A considered
                <br />
                approach to
                <br />
                cutting.
              </h2>
              <p className="body-copy">
                A manufacturing focus that connects tool design, production and
                inspection with real machining applications.
              </p>
            </div>
            <div className="why-items">
              <div className="why-item reveal">
                <span>01 /</span>
                <div>
                  <h3>Focused product range</h3>
                  <p>
                    Solid-carbide round tools and indexable tooling for varied
                    cutting applications.
                  </p>
                </div>
              </div>
              <div className="why-item reveal">
                <span>02 /</span>
                <div>
                  <h3>Manufacturing capability</h3>
                  <p>
                    Publicly described processes include grinding, production
                    and inspection.
                  </p>
                </div>
              </div>
              <div className="why-item reveal">
                <span>03 /</span>
                <div>
                  <h3>Technical perspective</h3>
                  <p>
                    Founder Vitthal Pol and technical expert Mahesh Zore are
                    identified in VP Tools&apos; public company information.
                  </p>
                </div>
              </div>
              <div className="why-item reveal">
                <span>04 /</span>
                <div>
                  <h3>Multi-location presence</h3>
                  <p>
                    Public pages mention facilities in Kolhapur, Belgaum and
                    Bangalore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="publications"
          className="testimonial"
          aria-labelledby="testimonial-title"
        >
          <div className="wrap testimonial-inner reveal">
            <div className="eyebrow">08 / Stories &amp; perspectives</div>
            <h2 id="testimonial-title" className="display">
              The best proof is
              <br />
              the work itself.
            </h2>
            <p>
              For publications, application information and approved VP Tools
              materials, contact the team directly. No unverified customer
              endorsement or project outcome is presented here.
            </p>
            <a
              className="arrow-link"
              href="mailto:enquiry@vptools.in?subject=VP%20Tools%20Information"
            >
              Ask for information <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          id="certificates"
          className="certificate-bar"
          aria-label="Certificates information"
        >
          <div className="wrap">
            <span className="eyebrow">Certificates</span>
            <p>
              For current certificate details and documents, please contact VP
              Tools.
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="contact-band"
          aria-labelledby="contact-title"
        >
          <div className="wrap contact-band-inner reveal">
            <div>
              <div className="eyebrow">09 / Start a conversation</div>
              <h2 id="contact-title" className="display">
                Let&apos;s make
                <br />
                the next cut.
              </h2>
            </div>
            <a
              className="button contact-button"
              href="mailto:enquiry@vptools.in?subject=VP%20Tools%20Enquiry"
              onClick={() => trackQuoteCtaClick("contact_band")}
            >
              Contact VP Tools <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer id="footer" className="footer">
        <div className="footer-top-strip" aria-hidden="true"></div>
        <div className="wrap">
          <div className="footer-main">
            <div className="footer-newsletter">
              <a
                className="brand"
                href="#top"
                aria-label="VP Tools, back to top"
              >
                <img
                  id="footer-brand-logo"
                  className="brand-logo"
                  src="/vp-tools-logo.svg"
                  alt="VP Tools — Quality Speed Confidence"
                  width={122}
                  height={44}
                  loading="lazy"
                />
              </a>
              <h3>Stay connected</h3>
              <form
                id="footer-newsletter-form"
                onSubmit={handleNewsletterSubmit}
                noValidate
              >
                <label htmlFor="footer-email">
                  Get updates on VP Tools products, capabilities and
                  publications.
                </label>
                <div className="footer-form">
                  <input
                    ref={emailInputRef}
                    id="footer-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    id="footer-submit"
                    type="submit"
                    disabled={submitting}
                    aria-label={
                      submitting ? "Submitting" : "Subscribe to updates"
                    }
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
                <p
                  id="footer-status"
                  className="footer-status"
                  role="status"
                  aria-live="polite"
                >
                  {footerStatus}
                </p>
              </form>
            </div>

            <nav className="footer-navigation" aria-label="Footer navigation">
              <h3>Links</h3>
              <div className="footer-links">
                <a href="#top">Home</a>
                <a href="#facilities">Facilities</a>
                <a href="#about">About</a>
                <a href="#publications">Publications</a>
                <a href="#products">Products</a>
                <a href="#certificates">Certificates</a>
                <a href="#segments">Product segments</a>
                <a href="#contact">Contact</a>
              </div>
            </nav>

            <div className="footer-contact">
              <h3>Contact info</h3>
              <p>
                Kolhapur, India
                <br />
                Facilities also noted in Belgaum and Bangalore.
              </p>
              <a href="mailto:enquiry@vptools.in">enquiry@vptools.in</a>
            </div>

            <div className="footer-hours">
              <h3>Working hours</h3>
              <p>Hours may vary by location.</p>
              <p>
                Contact the team to arrange a visit or discuss your tooling
                needs.
              </p>
              <a href="mailto:enquiry@vptools.in?subject=Visit%20Enquiry">
                Arrange a visit ↗
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-credit">
              © <span id="footer-year">{currentYear}</span> VP Tools. All rights
              reserved.
              <br />
              Illustrative stock imagery is not a depiction of VP Tools&apos;
              facilities or products.
            </p>
            <nav
              className="footer-social"
              aria-label="VP Tools social links"
            >
              <a
                href="https://www.facebook.com/vptoolsindia"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook aria-hidden="true" />
                Facebook
              </a>
              <a
                href="https://www.instagram.com/vp_tools_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram aria-hidden="true" />
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/vp-tools/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin aria-hidden="true" />
                LinkedIn
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
