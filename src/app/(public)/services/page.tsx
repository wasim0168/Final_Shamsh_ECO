import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Factory, Home, Lightbulb, Recycle, Truck } from "lucide-react";
import { services } from "@/app/data/services";

export const metadata: Metadata = {
  title: "Solar Panel Recycling Services | SHAMSH Eco",
  description: "Solar panel collection, bulk recycling, home pickup and consulting.",
  alternates: { canonical: "https://shamsheco.com/services" },
};

const icons = {
  "solar-panel-collection": Truck,
  "bulk-solar-panel-recycling": Recycle,
  "industrial-solar-waste": Factory,
  "residential-solar-panel-pickup": Home,
  "recycling-certificates": Award,
  "solar-waste-consulting": Lightbulb,
};

export default function ServicesPage() {
  return (
    <main className="bg-green-50 text-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-600 px-4 pt-40 pb-32 text-center text-white">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-300">What we do</p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Our Services</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-green-100">
          Responsible solar panel recycling solutions for homes, businesses and solar farms.
        </p>
      </section>

      {/* Cards */}
      <section className="mx-auto -mt-20 grid max-w-6xl gap-8 px-4 pb-20 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = icons[s.slug as keyof typeof icons] ?? Recycle;
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group rounded-3xl bg-gradient-to-br from-green-400 to-teal-600 p-[2px] shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-300"
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white p-8 transition duration-300 group-hover:bg-green-950">
                <Icon className="absolute -right-6 -top-6 h-32 w-32 text-green-100 transition group-hover:text-white/10" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 text-white shadow-md transition group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="h-8 w-8" />
                </div>
                <h2 className="relative mt-6 text-xl font-bold group-hover:text-white">{s.name}</h2>
                <p className="relative mt-3 flex-1 text-gray-600 group-hover:text-green-100">{s.intro}</p>
                <span className="relative mt-6 flex items-center gap-2 font-semibold text-green-600 group-hover:text-green-300">
                  Learn more
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-2" />
                </span>
              </div>
            </Link>
          );
        })}
      </section>

      {/* CTA */}
      <section className="bg-green-800 px-4 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Not sure which service you need?</h2>
        <p className="mt-3 text-green-100">Send us your panel details and location.</p>
        <a href="https://wa.me/916261196163" className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-green-800 hover:bg-green-100">
          Chat on WhatsApp
        </a>
      </section>
    </main>
  );
}