import { HeroArt, FocusArt, MottoArt } from "@/components/Illustrations";
import { icons } from "@/components/Icons";
import siteConfig from "@/site.config";

const strip = [
  "Agile, sprint-based delivery",
  "Multilingual customer care",
  "Search-first marketing",
  "Built for online marketplaces",
];

const services = [
  {
    key: "marketing",
    title: "Marketing",
    text: "Campaigns across online and offline channels, picked for where your customers actually spend their time.",
  },
  {
    key: "telemarketing",
    title: "Telemarketing",
    text: "Inbound and outbound calling that qualifies leads, books meetings and follows up so nothing goes cold.",
  },
  {
    key: "seo",
    title: "SEO",
    text: "Technical fixes, useful content and quality links that lift your pages for the searches that matter to you.",
  },
  {
    key: "support",
    title: "Customer service",
    text: "A support desk that answers quickly, solves problems and tells you what your customers are really saying.",
  },
  {
    key: "development",
    title: "Web & app development",
    text: "Websites, landing pages and platform features, built and maintained by our own developers.",
  },
  {
    key: "creative",
    title: "Creative & content",
    text: "Promos, ad creative and branded content for social, video and display — made to be noticed.",
  },
];

const stops = [
  { title: "Discover", text: "We learn your goals, your customers and your numbers before we touch anything." },
  { title: "Plan the sprint", text: "Short sprints with clear tasks, owners and a result you can measure." },
  { title: "Build & launch", text: "We ship campaigns, pages and fixes, testing as we go." },
  { title: "Review & improve", text: "We report results, keep what works and change what doesn't — then go again." },
];

const focusPoints = [
  "More quality listings",
  "More qualified buyers",
  "Faster, findable pages",
  "Fewer support tickets",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Digital services from Latvia</span>
            <h1>
              We keep your business <em>moving.</em>
            </h1>
            <p className="hero-lead">
              Marketing, SEO, telemarketing and customer care for online businesses — planned in short sprints and
              delivered by one team.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">
                Talk to us
              </a>
              <a className="btn btn-ghost" href="#services">
                See our services
              </a>
            </div>
          </div>
          <div className="hero-art">
            <HeroArt />
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="strip">
        <div className="container strip-grid">
          {strip.map((s) => (
            <div className="strip-item" key={s}>
              <span className="strip-dot" />
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Services</span>
              <h2>Everything your growth needs, under one roof.</h2>
            </div>
            <p>
              Pick one service or combine them. Either way you get one team that knows your business and reports to
              you in plain language.
            </p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <article className="service" key={s.key}>
                <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="service-icon">{icons[s.key]}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section approach" id="approach">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">How we work</span>
              <h2>Agile, one stop at a time.</h2>
            </div>
            <p>
              Every project runs on the Agile method: small steps, quick feedback and steady progress you can see each
              week.
            </p>
          </div>
          <div className="route">
            {stops.map((s, i) => (
              <div className="stop" key={s.title}>
                <div className="stop-num">STOP {String(i + 1).padStart(2, "0")}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOCUS */}
      <section className="section focus" id="focus">
        <div className="container focus-grid">
          <div className="focus-art">
            <FocusArt />
          </div>
          <div>
            <span className="eyebrow">Our focus</span>
            <h2>Classifieds and online marketplaces.</h2>
            <p className="focus-lead">
              Our work today centres on classified ads platforms — where traffic, trust and fast support decide who
              wins. We put our programming, promos, ad creative and branded content behind that one goal.
            </p>
            <ul className="ticks">
              {focusPoints.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MOTTO */}
      <section className="section motto">
        <div className="container motto-inner">
          <div>
            <span className="eyebrow" style={{ color: "#ff8a6f" }}>
              Our motto
            </span>
            <h2 style={{ marginTop: 14 }}>
              Keep moving <span>forward.</span>
            </h2>
          </div>
          <div>
            <MottoArt />
            <p style={{ marginTop: 24 }}>
              Small improvements every week add up. We look after each project every day, we listen before we act, and
              we keep making the next version better.
            </p>
            <p>
              <strong>Good creative work travels across every channel and platform.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="contact-card">
            <div>
              <h2>Let&apos;s talk about your project.</h2>
              <p>Tell us what you need and where you want to be. We&apos;ll come back with a clear plan and next steps.</p>
              <a
                className="btn btn-light"
                style={{ marginTop: 28 }}
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Project enquiry")}`}
              >
                Write to us
              </a>
            </div>
            <dl className="contact-box">
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </dd>
              <dt>Company</dt>
              <dd style={{ marginBottom: 0 }}>{siteConfig.name}</dd>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
