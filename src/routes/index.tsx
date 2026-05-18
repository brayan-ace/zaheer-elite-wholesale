import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  MessageCircle,
  Truck,
  ShieldCheck,
  PackageCheck,
  Tags,
  Boxes,
  Headphones,
  BadgeCheck,
  Wrench,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Snowflake,
  Wind,
  WashingMachine,
  Tv,
  Refrigerator,
  ChefHat,
  Zap,
  Fan,
} from "lucide-react";

import { Navbar } from "../components/Navbar";
import { FloatingWhatsApp } from "../components/FloatingWhatsApp";
import { Logo } from "../components/Logo";
import { SITE, waLink } from "../lib/site";

import hero from "../assets/hero.jpg";
import catFridge from "../assets/cat-fridge.jpg";
import catAC from "../assets/cat-ac.jpg";
import catWasher from "../assets/cat-washer.jpg";
import catTV from "../assets/cat-tv.jpg";
import catFreezer from "../assets/cat-freezer.jpg";
import catKitchen from "../assets/cat-kitchen.jpg";
import catElectrical from "../assets/cat-electrical.jpg";
import catCooling from "../assets/cat-cooling.jpg";
import t1 from "../assets/t1.jpg";
import t2 from "../assets/t2.jpg";
import t3 from "../assets/t3.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const categories = [
  { name: "Refrigerators", img: catFridge, desc: "Premium cooling for homes and businesses.", icon: Refrigerator },
  { name: "Air Conditioners", img: catAC, desc: "Inverter & split units for every space.", icon: Wind },
  { name: "Washing Machines", img: catWasher, desc: "Front & top load — domestic and commercial.", icon: WashingMachine },
  { name: "Smart TVs", img: catTV, desc: "4K, OLED & QLED displays in bulk.", icon: Tv },
  { name: "Deep Freezers", img: catFreezer, desc: "Heavy-duty cold storage solutions.", icon: Snowflake },
  { name: "Kitchen Appliances", img: catKitchen, desc: "Blenders, mixers, microwaves & more.", icon: ChefHat },
  { name: "Electrical Equipment", img: catElectrical, desc: "Industrial-grade power distribution.", icon: Zap },
  { name: "Cooling Systems", img: catCooling, desc: "Fans, coolers & ventilation at scale.", icon: Fan },
];

const featured = [
  { name: "InverterCool Pro 540L Refrigerator", img: catFridge, price: "₦ Wholesale", rating: 4.9 },
  { name: "ArcticBreeze 1.5HP Split AC", img: catAC, price: "₦ Wholesale", rating: 4.8 },
  { name: "PureWash 10kg Front Load", img: catWasher, price: "₦ Wholesale", rating: 4.9 },
  { name: "VisionX 65\" 4K Smart TV", img: catTV, price: "₦ Wholesale", rating: 5.0 },
  { name: "PolarMax 400L Deep Freezer", img: catFreezer, price: "₦ Wholesale", rating: 4.7 },
  { name: "ChefPro Kitchen Suite", img: catKitchen, price: "₦ Wholesale", rating: 4.8 },
];

const advantages = [
  { icon: Boxes, title: "Bulk Orders", desc: "Optimized for distributors, contractors and retail chains." },
  { icon: Truck, title: "Fast Delivery", desc: "Nationwide logistics with tracked dispatch." },
  { icon: BadgeCheck, title: "Genuine Products", desc: "100% authentic, factory-sealed inventory." },
  { icon: Tags, title: "Wholesale Pricing", desc: "Transparent tiered pricing for every volume." },
  { icon: PackageCheck, title: "Large Inventory", desc: "Warehouse stocked across all major brands." },
  { icon: Headphones, title: "Trusted Support", desc: "Dedicated account managers — always on." },
  { icon: ShieldCheck, title: "Warranty Coverage", desc: "Manufacturer-backed warranty on every unit." },
  { icon: Wrench, title: "Professional Service", desc: "Installation, maintenance and after-sales." },
];

const services = [
  { title: "Wholesale Distribution", desc: "End-to-end supply to retailers and resellers across the region." },
  { title: "Product Supply", desc: "Procurement-grade fulfillment for hotels, estates and projects." },
  { title: "Delivery Services", desc: "Insured logistics — from warehouse to your doorstep." },
  { title: "Installation", desc: "Certified technicians for ACs, generators and appliances." },
  { title: "Maintenance", desc: "Preventive and corrective service contracts for fleets." },
  { title: "Consultation", desc: "Specification & sourcing advisory for large procurements." },
];

const testimonials = [
  {
    name: "Adewale O.",
    role: "Retail Chain Owner, Lagos",
    img: t1,
    quote:
      "Zaheer Electronics has been our backbone for appliance supply for over three years. Pricing, logistics and after-sales — all world class.",
  },
  {
    name: "Ngozi A.",
    role: "Procurement Lead, Hospitality Group",
    img: t2,
    quote:
      "Outfitted three new properties with refrigerators, ACs and TVs in record time. Genuine stock, clean invoicing, zero hassle.",
  },
  {
    name: "Ibrahim K.",
    role: "Electrical Contractor",
    img: t3,
    quote:
      "Their wholesale pricing on generators and electrical equipment lets us win bids we couldn't touch before. Highly recommended.",
  },
];

function Index() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-clip text-white">
      <Navbar />
      <FloatingWhatsApp />

      {/* HERO */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-36">
        <div className="absolute inset-0 -z-10">
          <img
            src={hero}
            alt="Premium electronics showroom"
            width={1920}
            height={1080}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute -top-40 -left-32 size-[520px] rounded-full bg-primary/30 blur-[120px] animate-pulse-glow" />
          <div className="absolute top-1/3 -right-32 size-[480px] rounded-full bg-amber-300/15 blur-[140px] animate-pulse-glow" />
        </div>

        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal max-w-4xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.2em] text-white/80">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Nigeria's premier wholesale electronics distributor
            </span>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              <span className="text-gradient">Powering Homes & Businesses</span>
              <br />
              <span className="text-white/95">with Premium Electronics</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/70 leading-relaxed">
              From refrigerators and air conditioners to smart TVs, generators and industrial
              equipment — Zaheer Electronics supplies trusted brands at true wholesale pricing,
              backed by warranty, fast delivery and expert support.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#categories"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-white glow-blue hover:scale-[1.03] transition-transform"
              >
                Explore Products
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={waLink("Hello Zaheer Electronics, I'd like to discuss wholesale pricing.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="size-4" />
                Contact on WhatsApp
              </a>
            </div>

            <dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
              {[
                ["17+", "Product categories"],
                ["10K+", "Units in stock"],
                ["500+", "Wholesale partners"],
                ["24/7", "Order support"],
              ].map(([k, v]) => (
                <div key={v} className="glass rounded-2xl p-5">
                  <dt className="text-3xl font-bold text-white font-display">{k}</dt>
                  <dd className="text-xs uppercase tracking-wider text-white/60 mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Floating appliance silhouettes */}
        <img
          src={catFridge}
          alt=""
          aria-hidden
          className="hidden xl:block absolute right-10 top-32 w-64 rounded-3xl glass p-4 animate-float opacity-90"
        />
        <img
          src={catTV}
          alt=""
          aria-hidden
          className="hidden xl:block absolute right-72 top-72 w-56 rounded-3xl glass p-4 animate-float opacity-90"
          style={{ animationDelay: "1.5s" }}
        />
      </section>

      {/* MARQUEE BRANDS / KEYWORDS */}
      <section className="border-y border-white/5 bg-black/30 py-6 overflow-hidden">
        <div className="flex animate-marquee gap-14 whitespace-nowrap text-white/40 text-sm uppercase tracking-[0.3em]">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            [
              "Wholesale Distribution",
              "Refrigerators",
              "Air Conditioners",
              "Smart TVs",
              "Generators",
              "Deep Freezers",
              "Kitchen Appliances",
              "Industrial Equipment",
              "Power Solutions",
              "Cooling Systems",
            ].map((t) => (
              <span key={`${i}-${t}`} className="flex items-center gap-14">
                {t}
                <span className="size-1 rounded-full bg-primary/60" />
              </span>
            ))
          )}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
              About Zaheer Electronics
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              A trusted name in <span className="text-gradient">large-scale electronics distribution</span>.
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              Zaheer Electronics is a leading wholesaler of premium home appliances and
              electronics — supplying retailers, contractors, hospitality groups and corporate
              clients with genuine products at true wholesale value. Our scale, inventory depth
              and logistics network let us deliver reliably across the country.
            </p>
            <p className="mt-4 text-white/70 leading-relaxed">
              We are obsessed with one thing: making sure your shelves, sites and projects are
              never short on the appliances people depend on every day.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                "Reliable nationwide supply",
                "Large warehouse inventory",
                "Trusted brand partners",
                "Wholesale-first pricing",
                "Dedicated account managers",
                "Warranty on every unit",
              ].map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/85">
                  <BadgeCheck className="size-5 text-primary" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="glass rounded-3xl p-2 glow-blue">
              <img
                src={hero}
                alt="Zaheer Electronics warehouse"
                width={1200}
                height={800}
                loading="lazy"
                className="rounded-2xl w-full h-[460px] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 glass rounded-2xl p-5 max-w-xs hidden md:block">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-primary/20 grid place-items-center">
                  <ShieldCheck className="size-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Warranty Backed</p>
                  <p className="text-xs text-white/60">Every product, every order.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
                Product Categories
              </span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold">Built for every space.</h2>
              <div className="shimmer-line h-px w-40 mt-5" />
            </div>
            <p className="max-w-md text-white/65">
              Browse our most-requested wholesale categories. Each ships with full warranty,
              installation guidance and bulk-friendly pricing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c) => {
              const Icon = c.icon;
              return (
                <article
                  key={c.name}
                  className="group relative glass rounded-3xl overflow-hidden hover:-translate-y-2 hover:glow-blue transition-all duration-500"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={c.img}
                      alt={c.name}
                      width={800}
                      height={800}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 glass rounded-xl p-2">
                      <Icon className="size-5 text-primary" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{c.name}</h3>
                    <p className="mt-2 text-sm text-white/65 leading-relaxed">{c.desc}</p>
                    <div className="mt-5 flex items-center gap-3">
                      <button className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
                        View Collection <ArrowRight className="size-4" />
                      </button>
                      <a
                        href={waLink(`Hi, I'd like a wholesale quote on ${c.name}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold rounded-full bg-emerald-500/15 text-emerald-300 px-3 py-1.5 hover:bg-emerald-500/25 transition-colors"
                      >
                        <MessageCircle className="size-3.5" />
                        Inquire
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section id="products" className="py-20 md:py-28 bg-black/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
              Featured Products
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">Best-selling wholesale lines.</h2>
            <p className="mt-4 text-white/65">
              A curated selection from our most-stocked categories. Inquire for bulk pricing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <article
                key={p.name}
                className="group relative glass rounded-3xl overflow-hidden hover:glow-blue transition-all duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 glass px-3 py-1 rounded-full text-xs font-semibold text-amber-300 flex items-center gap-1">
                    <Star className="size-3 fill-amber-300" /> {p.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold leading-snug">{p.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-primary font-bold">{p.price}</span>
                    <a
                      href={waLink(`Hi, I'd like a wholesale quote on the ${p.name}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold rounded-full bg-primary/20 text-primary px-4 py-2 hover:bg-primary/30 transition-colors"
                    >
                      <MessageCircle className="size-4" /> Inquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHOLESALE ADVANTAGES */}
      <section id="wholesale" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
              Wholesale Advantages
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              Built for <span className="text-gradient">serious volume</span>.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {advantages.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.title}
                  className="glass rounded-2xl p-6 hover:-translate-y-1.5 hover:bg-white/[0.06] transition-all duration-400"
                >
                  <div className="size-12 rounded-xl bg-gradient-to-br from-primary/30 to-amber-400/10 grid place-items-center mb-4">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-28 bg-black/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
                Our Services
              </span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold">Beyond the box.</h2>
            </div>
            <p className="max-w-md text-white/65">
              From sourcing to installation, we operate as an extension of your procurement team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="group relative glass rounded-2xl p-7 overflow-hidden hover:-translate-y-1 transition-all"
              >
                <div className="absolute -top-10 -right-10 size-32 rounded-full bg-primary/15 blur-2xl group-hover:bg-primary/30 transition-colors" />
                <span className="text-5xl font-bold font-display text-white/10 group-hover:text-primary/40 transition-colors">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
              Customer Stories
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">Trusted at scale.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="glass rounded-3xl p-7 hover:glow-blue transition-all duration-500"
              >
                <div className="flex gap-1 text-amber-300 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-300" />
                  ))}
                </div>
                <blockquote className="text-white/85 leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="size-14 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-white/55">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] p-10 md:p-16 glass glow-blue">
            <div className="absolute inset-0 -z-10 grid-bg opacity-40" />
            <div className="absolute -top-32 -right-20 size-80 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="absolute -bottom-32 -left-10 size-80 rounded-full bg-primary/30 blur-3xl" />

            <div className="grid lg:grid-cols-[1.4fr,1fr] gap-10 items-center">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-emerald-300 font-semibold">
                  Place a wholesale order in minutes
                </span>
                <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
                  Talk to our wholesale desk on{" "}
                  <span className="text-gradient">WhatsApp</span>.
                </h2>
                <p className="mt-5 text-white/70 max-w-xl">
                  Send us your product list, target quantities and delivery location. We'll
                  reply with availability, pricing tiers and dispatch timelines — usually within
                  minutes.
                </p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href={waLink(
                      "Hello Zaheer Electronics, I'd like a wholesale quote.\n\nProducts:\nQuantities:\nDelivery location:"
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-4 font-semibold text-white hover:bg-emerald-400 transition-colors"
                  >
                    <MessageCircle className="size-5" />
                    Chat {SITE.whatsappDisplay}
                  </a>
                  <a
                    href={`tel:${SITE.whatsapp}`}
                    className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    <Phone className="size-5" /> Call Now
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { k: "Reply time", v: "< 10 min" },
                  { k: "Min. order", v: "Flexible" },
                  { k: "Delivery", v: "Nationwide" },
                  { k: "Payment", v: "Secure" },
                ].map((s) => (
                  <div key={s.k} className="glass rounded-2xl p-5">
                    <p className="text-2xl font-bold font-display">{s.v}</p>
                    <p className="text-xs uppercase tracking-wider text-white/55 mt-1">{s.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION + CONTACT */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
              Visit & Contact
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">Find us, reach us.</h2>
          </div>

          <div className="grid lg:grid-cols-[1.4fr,1fr] gap-8">
            <div className="glass rounded-3xl overflow-hidden h-[460px]">
              <iframe
                title="Zaheer Electronics location"
                src={SITE.mapsEmbed}
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="grid gap-4">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="glass rounded-2xl p-6 flex gap-4 hover:bg-white/[0.06] transition-colors"
              >
                <div className="size-12 rounded-xl bg-primary/20 grid place-items-center shrink-0">
                  <MapPin className="size-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Showroom & Warehouse</p>
                  <p className="text-sm text-white/65 mt-1">
                    Tap to view on Google Maps and get directions.
                  </p>
                </div>
              </a>

              <a
                href={waLink("Hello Zaheer Electronics!")}
                target="_blank"
                rel="noreferrer"
                className="glass rounded-2xl p-6 flex gap-4 hover:bg-white/[0.06] transition-colors"
              >
                <div className="size-12 rounded-xl bg-emerald-500/20 grid place-items-center shrink-0">
                  <MessageCircle className="size-6 text-emerald-300" />
                </div>
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-sm text-white/65 mt-1">{SITE.whatsappDisplay}</p>
                </div>
              </a>

              <a
                href={`tel:${SITE.whatsapp}`}
                className="glass rounded-2xl p-6 flex gap-4 hover:bg-white/[0.06] transition-colors"
              >
                <div className="size-12 rounded-xl bg-primary/20 grid place-items-center shrink-0">
                  <Phone className="size-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Call</p>
                  <p className="text-sm text-white/65 mt-1">{SITE.whatsappDisplay}</p>
                </div>
              </a>

              <div className="glass rounded-2xl p-6 flex gap-4">
                <div className="size-12 rounded-xl bg-amber-400/15 grid place-items-center shrink-0">
                  <Clock className="size-6 text-amber-300" />
                </div>
                <div>
                  <p className="font-semibold">Business Hours</p>
                  <p className="text-sm text-white/65 mt-1">Mon – Sat: 8:00am – 7:00pm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black/60 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-4 gap-10">
          <div>
            <Logo className="h-12" />
            <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-xs">
              Premium wholesale electronics & home appliance distribution — trusted by retailers,
              contractors and enterprises across Nigeria.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="size-10 rounded-full glass grid place-items-center hover:bg-primary/20 transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/65">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#categories" className="hover:text-white">Categories</a></li>
              <li><a href="#products" className="hover:text-white">Products</a></li>
              <li><a href="#wholesale" className="hover:text-white">Wholesale</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-white/65">
              {categories.slice(0, 7).map((c) => (
                <li key={c.name}>
                  <a href="#categories" className="hover:text-white">{c.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 text-primary" />
                <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                  View on Google Maps
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="size-4 mt-0.5 text-primary" />
                <a href={`tel:${SITE.whatsapp}`} className="hover:text-white">{SITE.whatsappDisplay}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="size-4 mt-0.5 text-primary" />
                <span>info@zaheerelectronics.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="size-4 mt-0.5 text-primary" />
                <span>Mon – Sat • 8am – 7pm</span>
              </li>
            </ul>
            <a
              href={waLink("Hello Zaheer Electronics!")}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400 transition-colors"
            >
              <MessageCircle className="size-4" /> WhatsApp Now
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-14 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} Zaheer Electronics. All rights reserved.</p>
          <p>Premium Wholesale Electronics & Home Appliances Distribution.</p>
        </div>
      </footer>
    </div>
  );
}
