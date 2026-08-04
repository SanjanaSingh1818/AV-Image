import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Briefcase, Users, MapPin, CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import portraitAbout from "@/assets/portrait-about.jpg";
import { CONTACT } from "@/lib/contact";

const SITE_URL = "https://avimagemanagement.com";
const PAGE_URL = `${SITE_URL}/corporate-soft-skills-trainer-delhi`;

export const Route = createFileRoute("/corporate-soft-skills-trainer-delhi")({
  head: () => ({
    meta: [
      { title: "Corporate Soft Skills Trainer in Delhi — Onsite & Virtual Workshops | Apoorva Verma" },
      {
        name: "description",
        content:
          "Hiring a corporate soft skills trainer in Delhi? Apoorva Verma delivers onsite and virtual workshops on communication, executive presence, etiquette and leadership for companies and institutions across Delhi NCR.",
      },
      { property: "og:title", content: "Corporate Soft Skills Trainer in Delhi — Apoorva Verma" },
      {
        property: "og:description",
        content: "Onsite and virtual corporate soft skills workshops for companies and institutions in Delhi NCR.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Corporate Soft Skills Trainer in Delhi — Apoorva Verma" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: CorporateTrainerDelhi,
});

const clients = [
  "Amity University", "Times Now", "Ramagya Group", "Ozone Signature", "Seher India", "Bhim Rao Ambedkar College, Delhi University",
];

const formats = [
  { t: "Onsite Workshops", d: "Half-day to two-day workshops delivered at your Delhi NCR office or campus." },
  { t: "Virtual Masterclasses", d: "Focused 2-3 hour virtual sessions for distributed or hybrid teams." },
  { t: "L&D Calendar Programs", d: "Modular soft skills rollouts integrated into your quarterly or annual training calendar." },
];

const faqs = [
  { q: "Do you conduct onsite corporate training in Delhi NCR?", a: "Yes. Apoorva Verma delivers onsite soft skills, executive presence and communication workshops at company offices, campuses and event venues across Delhi NCR, including Gurgaon and Noida, in addition to virtual sessions." },
  { q: "What topics do your corporate workshops cover?", a: "Executive presence, communication mastery, workplace etiquette, leadership and emotional intelligence, client-facing skills, and wellness and resilience — customised by function, seniority and industry." },
  { q: "What is the minimum group size for a workshop?", a: "Sessions can be tailored for small teams or larger cohorts of 100+ participants, and are commonly delivered for departments, new-hire cohorts or full L&D calendars." },
  { q: "How do we book a workshop for our company?", a: "Share your team size, goals and preferred format via WhatsApp, email or the contact form, and Apoorva will propose relevant modules and a delivery plan." },
];

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

function CorporateTrainerDelhi() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Corporate Soft Skills Training",
    name: "Corporate Soft Skills Training in Delhi",
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: [{ "@type": "City", name: "Delhi" }, "Gurgaon", "Noida", "Faridabad"],
    url: PAGE_URL,
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="grid md:grid-cols-2 gap-16 items-center mb-28">
        <motion.div {...fadeUp}>
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-4 flex items-center gap-2"><MapPin size={14}/> Delhi NCR</p>
          <h1 className="text-5xl md:text-6xl font-light leading-[1.05]">
            Corporate Soft Skills Trainer in <span className="italic text-gradient-gold">Delhi</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Onsite and virtual workshops on communication, executive presence,
            etiquette and leadership for companies and institutions across Delhi NCR.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="glass-btn-gold rounded-full px-8 py-4 text-sm tracking-widest uppercase inline-flex items-center gap-2">
              Book a Workshop <ArrowRight size={16}/>
            </a>
            <Link to="/services" className="glass-btn rounded-full px-8 py-4 text-sm tracking-widest uppercase">
              See All Programs
            </Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
          <div className="absolute -inset-6 bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-3xl -z-10"/>
          <img src={portraitAbout} alt="Apoorva Verma, corporate soft skills trainer in Delhi" loading="lazy" className="rounded-3xl object-cover object-top w-full aspect-[4/5] glass-strong p-2"/>
        </motion.div>
      </section>

      {/* Trusted by */}
      <motion.section {...fadeUp} className="mb-28">
        <div className="glass-strong rounded-3xl p-10 md:p-12">
          <h2 className="text-2xl md:text-3xl font-display mb-6 flex items-center gap-3"><Building2 className="text-primary" size={24}/> Delivered training for</h2>
          <div className="flex flex-wrap gap-3">
            {clients.map((c) => (
              <span key={c} className="glass rounded-full px-5 py-2 text-sm text-foreground/85">{c}</span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Formats */}
      <section className="mb-28">
        <motion.div {...fadeUp} className="mb-12 text-center">
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-3">Delivery Formats</p>
          <h2 className="text-4xl md:text-5xl font-light">Training That Fits Your <span className="italic text-gradient-gold">Team</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {formats.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.08 }} className="glass rounded-3xl p-8 hover-lift">
              <Briefcase className="text-primary mb-4" size={24}/>
              <h3 className="text-lg font-display mb-2">{s.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why local */}
      <motion.section {...fadeUp} className="mb-28 grid md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-8 text-center">
          <Users className="text-primary mx-auto mb-4" size={26}/>
          <h3 className="text-lg font-display mb-2">200+ Trained per Session</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Experience running large cohort workshops as well as focused small-group coaching.</p>
        </div>
        <div className="glass rounded-2xl p-8 text-center">
          <CheckCircle2 className="text-primary mx-auto mb-4" size={26}/>
          <h3 className="text-lg font-display mb-2">Customised by Function</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Modules adapted for leadership, sales, client-facing and fresh-recruit teams.</p>
        </div>
        <div className="glass rounded-2xl p-8 text-center">
          <MapPin className="text-primary mx-auto mb-4" size={26}/>
          <h3 className="text-lg font-display mb-2">Local, Onsite Delivery</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Based in Delhi — no travel logistics or time-zone friction for onsite sessions.</p>
        </div>
      </motion.section>

      {/* FAQ */}
      <section className="mb-20">
        <motion.div {...fadeUp} className="mb-10 text-center">
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-3">Questions</p>
          <h2 className="text-3xl md:text-4xl font-light">Frequently <span className="italic text-gradient-gold">Asked</span></h2>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg mb-2">{f.q}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <motion.div {...fadeUp} className="glass-strong rounded-3xl p-12 text-center">
        <h2 className="text-3xl md:text-4xl font-light">Build a training program for your team</h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Share your audience, goals and timeline. Apoorva can customize modules by function, seniority and industry.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="glass-btn-gold rounded-full px-8 py-4 text-sm uppercase tracking-widest">WhatsApp Me</a>
          <Link to="/contact" className="glass-btn rounded-full px-8 py-4 text-sm uppercase tracking-widest">Reach Out</Link>
        </div>
      </motion.div>
    </div>
  );
}
