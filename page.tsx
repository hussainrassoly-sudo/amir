"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Factory,
  FileText,
  Mail,
  MapPin,
  Menu,
  Paperclip,
  Phone,
  Recycle,
  Scale,
  ShieldCheck,
  Train,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type IconType = React.ComponentType<{ className?: string }>;
type ServicePage = { id: string; title: string; icon: IconType; intro: string; bullets: string[]; image: string; };
type SellPage = { id: string; title: string; copy: string; };
type InfoCard = { title: string; text: string; };

const HERO_BG = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80";
const INDUSTRIAL_BG = "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?auto=format&fit=crop&w=1600&q=80";
const PROJECT_BG = "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1600&q=80";
const MAP_EMBED = "https://www.google.com/maps?q=45%20Elgee%20Road%20Bellevue%20WA&output=embed";

const servicePages: ServicePage[] = [
  { id: "bin-service", title: "Skip Bin Service", icon: Truck, intro: "Fast skip bin delivery and scrap collection across Perth and WA for industrial, commercial, demolition, and public customers.", bullets: ["Fast bin delivery and changeovers", "Suitable for mixed ferrous and non-ferrous scrap", "Commercial, industrial, and demolition support", "Metro and regional WA service capability"], image: HERO_BG },
  { id: "demolition", title: "Demolition Scrap", icon: Building2, intro: "Structural scrap, redevelopment scrap, and site clean-up support with practical removal and stronger value recovery pathways.", bullets: ["Steel recovery from demolition projects", "Fast removal and site clearance", "Contractor-focused service", "Heavy and awkward scrap handling"], image: INDUSTRIAL_BG },
  { id: "factory-dismantling", title: "Factory Dismantling", icon: Factory, intro: "Machinery, plant, and structural steel removal for shutdowns, upgrades, and industrial site changes.", bullets: ["Machinery and plant removal", "Shutdown and strip-out support", "Heavy scrap recovery", "Structured and safe process"], image: INDUSTRIAL_BG },
  { id: "weighbridge", title: "Weighbridge Service", icon: Scale, intro: "Accurate weighing and fast processing for trucks, bins, commercial loads, and industrial scrap deliveries.", bullets: ["Truck and trailer access", "Fast entry and exit", "Accurate load measurement", "Commercial and bulk use"], image: INDUSTRIAL_BG },
  { id: "commercial-recycling", title: "Commercial Recycling", icon: Recycle, intro: "Ongoing business scrap solutions for workshops, warehouses, manufacturers, transport depots, and industrial operators.", bullets: ["Regular pickups available", "Bulk handling capability", "Bins supplied when needed", "Long-term service support"], image: INDUSTRIAL_BG },
  { id: "mining", title: "Mining & Regional WA", icon: Train, intro: "WA mining and regional scrap service designed for remote jobs, shutdowns, and heavy steel recovery.", bullets: ["Regional and remote site support", "Heavy steel recycling", "Logistics coordination", "WA-wide project positioning"], image: PROJECT_BG },
];

const sellToUsPages: SellPage[] = [
  { id: "household-scrap", title: "Household Scrap", copy: "We buy household metal including whitegoods, fencing, gates, tools, metal furniture, and general residential scrap suitable for recycling." },
  { id: "vehicles-machinery", title: "Vehicles & Heavy Equipment", copy: "Cars, trucks, trailers, generators, plant items, machinery, and heavy equipment can be purchased for recovery, dismantling, and recycling." },
  { id: "electronic-recycling", title: "Electronic Recycling", copy: "Cable, motors, switchboards, and metal-rich electrical items can be assessed for suitable electronic recycling pathways." },
  { id: "manufacturing-scrap", title: "Manufacturing Scrap", copy: "Production offcuts, obsolete stock, steel, stainless, aluminium, and recurring factory scrap streams are handled with practical service." },
  { id: "demolition-material", title: "Demolition Material", copy: "Structural steel, beams, plate, pipe, reinforcement, and mixed demolition metals can be directed into efficient recycling streams." },
  { id: "materials-accepted", title: "Materials Accepted", copy: "Accepted materials may include steel, cast iron, stainless steel, aluminium, copper, brass, cable, and a range of industrial and commercial grades." },
];

const highlights: InfoCard[] = [
  { title: "Industrial & Manufacturing", text: "Factory scrap, shutdown clean-ups, production offcuts, and industrial metal streams handled with stronger structure." },
  { title: "Mining & Regional Projects", text: "Support for regional WA, remote operations, mine-site scrap, and heavy industrial recovery requirements." },
  { title: "Demolition & Site Recovery", text: "Fast response for structural steel, redevelopment scrap, and site-based scrap removal requirements." },
  { title: "Public & Household Drop-Off", text: "A cleaner, more professional yard experience for local customers bringing eligible scrap to the site." },
];

const sectors: InfoCard[] = [
  { title: "Mining", text: "WA shutdowns, regional recovery, and heavy steel scrap programs." },
  { title: "Construction", text: "Site scrap, structural steel, and project clean-up support." },
  { title: "Manufacturing", text: "Factory scrap, offcuts, obsolete stock, and plant upgrades." },
  { title: "Transport", text: "Fleet yards, depots, and transport-related scrap streams." },
  { title: "Government", text: "Public works, maintenance depots, and asset replacement recovery." },
  { title: "Public", text: "Household and small trade drop-off with straightforward yard access." },
];

const projectCards: InfoCard[] = [
  { title: "Factory Shutdown Recovery", text: "Large-scale steel, machinery, and plant recovery support with coordinated removal and transport planning." },
  { title: "Demolition Site Clearance", text: "Full scrap recovery support for demolition contractors requiring fast steel removal and efficient site clearance." },
  { title: "Mining Scrap Recovery", text: "Regional WA and mine-site positioning for shutdown clean-ups, heavy steel, and remote logistics support." },
];

const processCards: InfoCard[] = [
  { title: "01 · Book Service", text: "Arrange pickup, bin delivery, or yard drop-off depending on your material and job size." },
  { title: "02 · Weigh & Assess", text: "Loads move through a practical weighbridge and yard process for fast handling." },
  { title: "03 · Process & Prepare", text: "Material is sorted, prepared, and managed for efficient recycling pathways." },
  { title: "04 · Recycle with Confidence", text: "Clear operations, value recovery, and practical service for ongoing customer trust." },
];

const equipmentCards: InfoCard[] = [
  { title: "Lefort Shear", text: "Heavy-duty shearing capability for dense ferrous scrap and industrial steel processing." },
  { title: "Material Handler", text: "Efficient loading, sorting, and stockpile management for yard productivity." },
  { title: "Baler", text: "Compaction support for selected scrap streams and transport efficiency." },
  { title: "Hook Lift Trucks", text: "Flexible delivery and pickup of bins and containers across customer sites." },
  { title: "Weighbridge", text: "Transparent weighing support for commercial loads and site throughput." },
  { title: "Excavators & Attachments", text: "On-site handling and scrap preparation for large-scale metal movements." },
];

const valuePoints = ["Top Scrap Prices Paid","Fast Payment","On-Site Pickup Available","No Hidden Fees"] as const;
const quickStats = ["20,000 sqm industrial yard capability","Servicing Perth & regional WA","Mining & large-scale project capability","Fast same-day response available"] as const;
const safetyPoints = ["Commitment to safe site access, traffic awareness, and operational discipline","Practical approach to compliant purchasing and responsible material handling","Focus on clear communication, site coordination, and efficient turnaround","Environmental benefit through recovery, recycling, and reduced landfill disposal"] as const;
const topBarItems = [{ label: "Phone", value: "0416 929 608", icon: Phone },{ label: "Location", value: "Bellevue, Perth WA", icon: MapPin },{ label: "Service Area", value: "Perth Metro & Regional WA", icon: Truck }] as const;
const contactServiceOptions = ["Skip Bin Service","Demolition Scrap","Factory Dismantling","Weighbridge Service","Commercial Recycling","Mining & Regional WA","General Enquiry"] as const;

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-slate-600">{text}</p> : null}
    </div>
  );
}

function MegaMenu({ title, items, onJump }: { title: string; items: { id: string; title: string }[]; onJump: (id: string) => void; }) {
  return (
    <div className="group relative hidden xl:block">
      <button className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">
        {title}
        <ChevronDown className="h-4 w-4" />
      </button>
      <div className="pointer-events-none absolute left-0 top-full z-40 pt-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
          <div className="grid gap-1">
            {items.map((item) => (
              <button key={item.id} onClick={() => onJump(item.id)} className="rounded-xl px-3 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChallengerMetalFinal() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeService, setActiveService] = useState(servicePages[0].id);
  const [activeSell, setActiveSell] = useState(sellToUsPages[0].id);
  const [selectedService, setSelectedService] = useState<(typeof contactServiceOptions)[number]>(contactServiceOptions[0]);
  const [attachmentLabel, setAttachmentLabel] = useState("No file chosen");

  const activeServiceData = useMemo(() => servicePages.find((item) => item.id === activeService) ?? servicePages[0], [activeService]);
  const activeSellData = useMemo(() => sellToUsPages.find((item) => item.id === activeSell) ?? sellToUsPages[0], [activeSell]);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    if (typeof document !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openService = (id: string) => {
    setActiveService(id);
    jumpTo("services-section");
  };

  const openSellCategory = (id: string) => {
    setActiveSell(id);
    jumpTo("sell-to-us-section");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 text-[11px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            {topBarItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-slate-200">
                <item.icon className="h-4 w-4 text-emerald-300" />
                <span className="font-semibold text-white">{item.label}:</span>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
          <div className="text-slate-300">Industrial Scrap Metal Recycling • Perth & Western Australia</div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <button onClick={() => jumpTo("home")} className="text-left">
            <div className="text-2xl font-black tracking-tight text-slate-950 lg:text-3xl">Challenger Metal Recycling</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-700">Perth • Western Australia</div>
          </button>
          <nav className="hidden items-center gap-8 xl:flex">
            <button onClick={() => jumpTo("about")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">About</button>
            <MegaMenu title="Services" items={servicePages.map((item) => ({ id: item.id, title: item.title }))} onJump={openService} />
            <MegaMenu title="Sell To Us" items={sellToUsPages.map((item) => ({ id: item.id, title: item.title }))} onJump={openSellCategory} />
            <button onClick={() => jumpTo("projects")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">Projects</button>
            <button onClick={() => jumpTo("equipment")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">Equipment</button>
            <button onClick={() => jumpTo("contact")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">Contact</button>
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <Button variant="outline" onClick={() => openService("bin-service")} className="rounded-full border-slate-300 px-5">Request Skip Bin</Button>
            <Button onClick={() => jumpTo("contact")} className="rounded-full px-5">Get a Quote</Button>
          </div>
          <button onClick={() => setMobileOpen((value) => !value)} className="xl:hidden" aria-label="Toggle menu">
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="border-t border-slate-200 bg-white xl:hidden">
              <div className="mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6">
                {[["About","about"],["Services","services-section"],["Projects","projects"],["Equipment","equipment"],["Contact","contact"]].map(([label, id]) => (
                  <button key={id} onClick={() => jumpTo(id)} className="block w-full rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-slate-50">{label}</button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="relative isolate overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to right, rgba(2,6,23,0.88), rgba(2,6,23,0.52)), url('${HERO_BG}')` }} />
          <div className="relative mx-auto grid min-h-[82vh] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
            <div className="max-w-3xl text-white">
              <div className="inline-block rounded-full bg-emerald-600 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">WE BUY SCRAP METAL • CARS • MACHINERY • INDUSTRIAL EQUIPMENT</div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">Industrial Scrap Metal Recycling</p>
              <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Top Scrap Metal Prices in Perth & WA — Big Corporate Capability. Fast Conversion.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">We buy scrap metal, cars, machinery, and industrial equipment. Get fast quotes, top market prices, and reliable on-site pickup across Perth and all of WA — including mining and regional projects.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" onClick={() => jumpTo("contact")} className="rounded-2xl px-6">Get Quote</Button>
                <Button size="lg" variant="secondary" onClick={() => openService("bin-service")} className="rounded-2xl px-6">View Services</Button>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <div className="col-span-full rounded-2xl border border-emerald-500/30 bg-emerald-700/20 p-4">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {valuePoints.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm font-semibold text-white"><CheckCircle2 className="h-4 w-4 text-emerald-300" />{item}</div>
                    ))}
                  </div>
                </div>
                {quickStats.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-white/8 p-4 backdrop-blur"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><p className="text-sm leading-6 text-slate-100">{item}</p></div>
                ))}
              </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="rounded-[28px] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <div className="overflow-hidden rounded-[22px] bg-white text-slate-900 shadow-xl">
                <div className="p-6 md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Why Choose Challenger</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight">Serious Scrap Buyers — Built for Industrial, Mining & Commercial Work</h3>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
                    <p>We focus on fast quotes, top scrap prices, professional service, and practical support across Perth and WA.</p>
                    <p>The design feels like a serious industrial recycler, while the messaging is built to generate calls, quotes, and commercial enquiries.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Industries We Serve" title="Supporting major industries across Perth & WA" text="Positioning Challenger as a large-scale operator for mining, construction, manufacturing, transport, government, and public sectors." />
          <div className="mt-10 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {sectors.map((item) => (<div key={item.title} className="rounded-xl bg-slate-100 p-4 text-center text-sm font-semibold text-slate-800">{item.title}</div>))}
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {highlights.map((item) => (
              <Card key={item.title} className="rounded-[24px] border-slate-200 shadow-sm"><CardContent className="p-6"><h3 className="text-lg font-bold tracking-tight text-slate-900">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="overflow-hidden rounded-[28px] shadow-2xl"><img src={INDUSTRIAL_BG} alt="Industrial recycling operations" className="h-full min-h-[340px] w-full object-cover" /></div>
            <div><SectionTitle eyebrow="About Challenger" title="Trusted scrap buyers with real industry experience" text="Challenger Metal Recycling combines real industry experience with a strong buying focus — helping customers across Perth and WA get maximum value for their scrap metal with fast, reliable service." /></div>
          </div>
        </section>

        <section id="services-section" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Services" title="Scrap Metal Services Across Perth & WA" text="Built for industrial, mining, commercial, demolition, and public customers." />
            <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
              <div className="grid gap-3 self-start">
                {servicePages.map((item) => (
                  <button key={item.id} onClick={() => openService(item.id)} className={`rounded-2xl border px-4 py-4 text-left transition ${activeService === item.id ? "border-emerald-700 bg-emerald-700 text-white shadow-lg" : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-100"}`}><div className="flex items-center gap-3"><item.icon className="h-5 w-5" /><span className="text-sm font-semibold">{item.title}</span></div></button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={activeServiceData.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }} className="overflow-hidden rounded-[28px] bg-white shadow-xl">
                  <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                    <div className="p-7 md:p-9">
                      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700"><activeServiceData.icon className="h-4 w-4" />Challenger Service</div>
                      <h3 className="mt-5 text-3xl font-bold tracking-tight">{activeServiceData.title}</h3>
                      <p className="mt-4 text-base leading-8 text-slate-600">{activeServiceData.intro}</p>
                      <div className="mt-6 grid gap-3">
                        {activeServiceData.bullets.map((bullet) => (<div key={bullet} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /><p className="text-sm leading-7 text-slate-700">{bullet}</p></div>))}
                      </div>
                    </div>
                    <div className="min-h-[320px] bg-cover bg-center" style={{ backgroundImage: `url('${activeServiceData.image}')` }} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="bg-emerald-700 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
            <div>
              <h3 className="text-2xl font-bold">We pay top prices — get a quote today</h3>
              <p className="mt-2 text-sm text-emerald-100">Fast response across Perth & WA for industrial, commercial, and public scrap enquiries.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => jumpTo("contact")} className="rounded-full bg-white px-6 text-emerald-700 hover:bg-slate-100">Call for today’s price</Button>
              <Button variant="outline" onClick={() => jumpTo("contact")} className="rounded-full border-white px-6 text-white">Get a Quote</Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionTitle eyebrow="Our Location" title="Easy access yard with drive-in weighbridge" text="Convenient truck access, clear entry layout, and fast turnaround for scrap drop-off and commercial deliveries." />
              <div className="mt-8 grid gap-4">
                {["Easy access for trucks and trailers","Drive-in weighbridge access for fast processing","Suitable for commercial loads, bins, and heavy vehicles"].map((item) => (<div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"><CheckCircle2 className="h-5 w-5 text-emerald-700" /><p className="text-sm text-slate-700">{item}</p></div>))}
              </div>
            </div>
            <div className="overflow-hidden rounded-[28px] shadow-xl"><iframe src={MAP_EMBED} className="h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Challenger Metal Recycling map" /></div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Projects & Capabilities" title="Real-world scrap recovery and industrial solutions" text="Designed to show capability in large-scale jobs, not just small scrap buying." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projectCards.map((item) => (<Card key={item.title} className="rounded-[26px] border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><CardContent className="p-7"><h3 className="text-xl font-bold tracking-tight text-slate-900">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processCards.map((item) => (<Card key={item.title} className="rounded-[26px] border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><CardContent className="p-7"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Wrench className="h-7 w-7" /></div><h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>))}
          </div>
        </section>

        <section id="sell-to-us-section" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Sell To Us" title="We Buy All Types of Scrap Metal" text="This section gives customers confidence by showing exactly the kinds of scrap Challenger purchases, from household scrap to vehicles, machinery, and electronics." />
          <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
            <div className="grid gap-3 self-start">
              {sellToUsPages.map((item) => (<button key={item.id} onClick={() => openSellCategory(item.id)} className={`rounded-2xl border px-4 py-4 text-left transition ${activeSell === item.id ? "border-slate-950 bg-slate-950 text-white shadow-lg" : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"}`}><span className="text-sm font-semibold">{item.title}</span></button>))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={activeSellData.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }} className="overflow-hidden rounded-[28px] bg-slate-950 text-white shadow-2xl">
                <div className="grid md:grid-cols-2">
                  <div className="p-7 md:p-9">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">Challenger Purchases</p>
                    <h3 className="mt-4 text-3xl font-bold tracking-tight">{activeSellData.title}</h3>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{activeSellData.copy}</p>
                  </div>
                  <div className="flex items-center justify-center bg-gradient-to-br from-emerald-700 to-slate-900 p-10">
                    <div className="max-w-md rounded-[28px] border border-white/10 bg-white/10 p-8 backdrop-blur">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">Why this matters</p>
                      <h4 className="mt-3 text-2xl font-bold">Customers want clarity</h4>
                      <p className="mt-4 text-sm leading-7 text-slate-200">Listing specific scrap categories makes the business look more established and easier to trust.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="equipment" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Equipment" title="Built for Serious Scrap Processing" text="This gives customers confidence that Challenger is set up for real scrap handling, not just small-volume buying." />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {equipmentCards.map((item) => (<Card key={item.title} className="rounded-[26px] border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><CardContent className="p-7"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Wrench className="h-7 w-7" /></div><h3 className="mt-5 text-xl font-bold tracking-tight">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <SectionTitle eyebrow="Contact" title="Get Paid for Your Scrap — Fast Quotes & Top Prices" text="Fast response for Perth and WA scrap enquiries." />
              <div className="mt-8 grid gap-4">
                {[{ icon: Phone, label: "Phone", value: "0416 929 608" },{ icon: MapPin, label: "Address", value: "45 Elgee Road, Bellevue WA" },{ icon: Mail, label: "Email", value: "info@challengermetal.com" }].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 rounded-[24px] border border-slate-200 p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><item.icon className="h-6 w-6" /></div>
                    <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p><p className="mt-1 text-base font-medium text-slate-900">{item.value}</p></div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="rounded-[30px] border-slate-200 shadow-xl">
              <CardContent className="p-7 md:p-8">
                <h3 className="text-2xl font-bold tracking-tight">Get Paid for Your Scrap — Fast Quotes & Top Prices</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">Use this enquiry form to send your scrap details.</p>
                <div className="mt-6 grid gap-4">
                  <Input className="h-12 rounded-2xl" placeholder="Your name" />
                  <Input className="h-12 rounded-2xl" placeholder="Company" />
                  <Input className="h-12 rounded-2xl" placeholder="Phone number" />
                  <Input className="h-12 rounded-2xl" placeholder="Email address" />
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold text-slate-700">Service needed</label>
                    <select value={selectedService} onChange={(event) => setSelectedService(event.currentTarget.value as (typeof contactServiceOptions)[number])} className="h-12 rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-slate-400">
                      {contactServiceOptions.map((option) => (<option key={option} value={option}>{option}</option>))}
                    </select>
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold text-slate-700">Attach photos or documents</label>
                    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-600 hover:border-slate-400">
                      <div className="flex items-center gap-3"><Paperclip className="h-4 w-4" /><span>{attachmentLabel}</span></div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Choose file</span>
                      <input type="file" multiple className="hidden" onChange={(event) => {
                        const files = event.currentTarget.files;
                        const names = files ? Array.from(files).map((file) => file.name) : [];
                        setAttachmentLabel(names.length ? names.join(", ") : "No file chosen");
                      }} />
                    </label>
                  </div>
                  <textarea aria-label="Enquiry details" className="min-h-[140px] rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400" placeholder="Tell us about your scrap metal, location, bins, or project requirements" />
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                    <div className="flex items-start gap-3"><FileText className="mt-1 h-5 w-5 shrink-0 text-emerald-700" /><div><strong className="text-slate-900">Tips for a faster and more accurate quote:</strong> send photos, estimated weight or quantity, material type, condition, and your site address or suburb.</div></div>
                  </div>
                  <Button className="h-12 rounded-2xl text-base">Send enquiry</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="safety" className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Safety & Environment" title="Safe, responsible, and operationally disciplined" text="We maintain high safety standards and responsible recycling practices across all operations." />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {safetyPoints.map((item) => (<div key={item} className="rounded-[26px] border border-white/10 bg-white/5 p-6"><div className="flex items-start gap-3"><ShieldCheck className="h-6 w-6 text-emerald-300" /><p className="text-sm text-slate-200">{item}</p></div></div>))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-xl font-black">Challenger Metal Recycling</h3>
            <p className="mt-4 text-sm text-slate-300">Top scrap prices across Perth & WA. We buy all metals, vehicles, and heavy equipment with fast service and top prices.</p>
            <div className="mt-6 space-y-2 text-sm text-slate-300">
              <div>📞 0416 929 608</div>
              <div>📍 Bellevue WA</div>
              <div>✉️ info@challengermetal.com</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Skip Bin Service</li>
              <li>Demolition Scrap</li>
              <li>Factory Dismantling</li>
              <li>Weighbridge</li>
              <li>Commercial Recycling</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Sell To Us</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Household Scrap</li>
              <li>Vehicles & Machinery</li>
              <li>Electronic Recycling</li>
              <li>Manufacturing Scrap</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Action</h4>
            <p className="text-sm text-slate-300 mb-4">Send photos & details for fast quote.</p>
            <Button onClick={() => jumpTo("contact")} className="w-full">Get Quote</Button>
          </div>
        </div>
        <div className="border-t border-white/10 text-center py-6 text-sm text-slate-400">© 2026 Challenger Metal Recycling — Perth WA</div>
      </footer>
    </div>
  );
}
