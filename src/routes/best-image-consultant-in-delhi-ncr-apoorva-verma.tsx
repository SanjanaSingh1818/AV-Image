import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Crown, Sparkles, MapPin, CheckCircle2, ArrowRight, Star } from "lucide-react";
import portrait from "@/assets/portrait-sitting.jpg";
import { CONTACT } from "@/lib/contact";

const SITE_URL = "https://avimagemanagement.com";
const PAGE_URL = `${SITE_URL}/best-image-consultant-in-delhi-ncr-apoorva-verma`;

export const Route = createFileRoute("/best-image-consultant-in-delhi-ncr-apoorva-verma")({
  head: () => ({
    meta: [
      { title: "Best Image Consultant in Delhi NCR — Apoorva Verma" },
      {
        name: "description",
        content:
          "Looking for the best image consultant in Delhi NCR? Apoorva Verma offers one-on-one image consulting, personal styling, colour analysis and presence coaching — in person or online.",
      },
      { property: "og:title", content: "Best Image Consultant in Delhi NCR — Apoorva Verma" },
      {
        property: "og:description",
        content: "One-on-one image consulting, personal styling and presence coaching in Delhi NCR.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Best Image Consultant in Delhi NCR — Apoorva Verma" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: ImageConsultantDelhi,
});

const areas = [
  "South Delhi", "Central Delhi", "West Delhi", "Gurgaon (Gurugram)", "Noida", "Faridabad",
];

const included = [
  { t: "Wardrobe & Colour Analysis", d: "Seasonal colour analysis and wardrobe audit to identify what fits your body, role and personal brand." },
  { t: "Personal Styling Sessions", d: "One-on-one styling for interviews, weddings, client meetings, on-camera appearances and everyday work wear." },
  { t: "Executive Presence Coaching", d: "Posture, body language, voice and first-impression coaching for founders, executives and job seekers." },
  { t: "Grooming & Etiquette", d: "Grooming standards, dining etiquette and social conduct for high-stakes professional and social settings." },
];

const faqs = [
  { q: "Do you offer in-person image consulting in Delhi?", a: "Yes. Apoorva Verma is based in Delhi and offers in-person one-on-one image consulting across Delhi NCR, including South Delhi, Central Delhi, Gurgaon and Noida, alongside online sessions for clients outside the region." },
  { q: "What does a typical image consulting session cover?", a: "Sessions are customised, but commonly include a wardrobe and colour analysis, styling recommendations, posture and body language coaching, and first-impression or personal branding guidance depending on your goals." },
  { q: "Is this only for corporate professionals?", a: "No. Apoorva works with corporate executives, job seekers, entrepreneurs, students and individuals preparing for weddings, interviews or on-camera appearances." },
  { q: "How do I book a consultation in Delhi?", a: "Reach out via WhatsApp, email or the contact form to share your goals, and Apoorva will recommend the right session format — in person in Delhi NCR or online." },
];

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };

function ImageConsultantDelhi() {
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
    serviceType: "Image Consulting",
    name: "Personal Image Consulting in Delhi",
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
            Best Image Consultant in <span className="italic text-gradient-gold">Delhi NCR</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            One-on-one image consulting, personal styling and presence coaching for
            professionals, entrepreneurs and job seekers across Delhi NCR — in person
            or online.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="glass-btn-gold rounded-full px-8 py-4 text-sm tracking-widest uppercase inline-flex items-center gap-2">
              Book a Session <ArrowRight size={16}/>
            </a>
            <Link to="/services" className="glass-btn rounded-full px-8 py-4 text-sm tracking-widest uppercase">
              See All Services
            </Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
          <div className="absolute -inset-6 bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-3xl -z-10"/>
          <img src={portrait} alt="Apoorva Verma, image consultant in Delhi" loading="lazy" className="rounded-3xl object-cover object-top w-full aspect-[4/5] glass-strong p-2"/>
        </motion.div>
      </section>

      {/* Areas served */}
      <motion.section {...fadeUp} className="mb-28">
        <div className="glass-strong rounded-3xl p-10 md:p-12">
          <h2 className="text-2xl md:text-3xl font-display mb-6">Serving clients across Delhi NCR</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Apoorva Verma is based in Delhi and works with clients throughout the National
            Capital Region, with sessions available in person or online for those further away.
          </p>
          <div className="flex flex-wrap gap-3">
            {areas.map((a) => (
              <span key={a} className="glass rounded-full px-5 py-2 text-sm text-foreground/85 flex items-center gap-2">
                <MapPin size={13} className="text-primary"/> {a}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* What's included */}
      <section className="mb-28">
        <motion.div {...fadeUp} className="mb-12 text-center">
          <p className="text-primary tracking-[0.3em] text-xs uppercase mb-3">What's Included</p>
          <h2 className="text-4xl md:text-5xl font-light">Personal <span className="italic text-gradient-gold">Image Consulting</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {included.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.08 }} className="glass rounded-3xl p-8 hover-lift flex gap-4">
              <CheckCircle2 className="text-primary shrink-0 mt-1" size={22}/>
              <div>
                <h3 className="text-lg font-display mb-2">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why local */}
      <motion.section {...fadeUp} className="mb-28 grid md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-8 text-center">
          <Crown className="text-primary mx-auto mb-4" size={26}/>
          <h3 className="text-lg font-display mb-2">Certified Expertise</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">International image consultancy certification and seasonal colour analysis credentials from the Indian School of Image Management.</p>
        </div>
        <div className="glass rounded-2xl p-8 text-center">
          <Star className="text-primary mx-auto mb-4" size={26}/>
          <h3 className="text-lg font-display mb-2">10+ Years Experience</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">A decade of training and consulting experience across corporate, education and individual clients in Delhi.</p>
        </div>
        <div className="glass rounded-2xl p-8 text-center">
          <Sparkles className="text-primary mx-auto mb-4" size={26}/>
          <h3 className="text-lg font-display mb-2">In-Person or Online</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Meet in Delhi NCR or book a virtual session — the format is built around what works for you.</p>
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
        <h2 className="text-3xl md:text-4xl font-light">Book your image consultation in Delhi</h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Share your goals and Apoorva will recommend the right format — in person in Delhi NCR or online.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="glass-btn-gold rounded-full px-8 py-4 text-sm uppercase tracking-widest">WhatsApp Me</a>
          <Link to="/contact" className="glass-btn rounded-full px-8 py-4 text-sm uppercase tracking-widest">Reach Out</Link>
        </div>
      </motion.div>
    </div>
  );
}
