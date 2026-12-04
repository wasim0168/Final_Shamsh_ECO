import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/app/data/services";

type Props = { params: Promise<{ slug: string }> };

const WHATSAPP = "https://wa.me/916261196163";

const faqs = [
  { q: "What details should I send?", a: "Your location, number of panels, their condition and a few photos." },
  { q: "Can I send damaged panels?", a: "Tell us the condition and share photos. Keep broken panels separate, covered and dry." },
  { q: "What will it cost?", a: "It depends on quantity, condition and location. Contact us for details." },
];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `https://shamsheco.com/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <main className="bg-green-50 text-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 to-emerald-600 px-4 pt-40 pb-20 text-center text-white">
        <p className="text-sm uppercase tracking-widest text-green-200">{s.name}</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-bold md:text-5xl">{s.heading}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-green-50">{s.intro}</p>
        <a href={WHATSAPP} className="mt-8 inline-block rounded-full bg-white px-7 py-3 font-semibold text-green-800 hover:bg-green-100">
          Contact us on WhatsApp
        </a>
      </section>

      {/* Step cards */}
     {/* Step cards */}
<section className="mx-auto max-w-5xl px-4 py-20">
  <p className="text-center text-sm font-semibold uppercase tracking-widest text-green-600">Simple process</p>
  <h2 className="mt-2 text-center text-3xl font-bold md:text-4xl">How we help</h2>

  <div className="mt-14 grid gap-8 md:grid-cols-3">
    {s.points.map((p, i) => (
      <div
        key={p}
        className="group relative rounded-3xl bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 p-[2px] shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-300"
      >
        <div className="relative h-full overflow-hidden rounded-[22px] bg-white p-8 transition duration-300 group-hover:bg-green-950">
          {/* big background number */}
          <span className="absolute -right-2 -top-6 text-[110px] font-black text-green-100 transition group-hover:text-white/10">
            {i + 1}
          </span>

          {/* icon */}
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 text-3xl shadow-md transition duration-300 group-hover:rotate-6 group-hover:scale-110">
            {["📍", "🔍", "♻️"][i % 3]}
          </div>

          <p className="relative mt-6 text-sm font-bold uppercase tracking-wider text-green-600 group-hover:text-green-300">
            Step {i + 1}
          </p>
          <p className="relative mt-2 text-lg font-semibold text-gray-900 group-hover:text-white">
            {p}
          </p>

          {/* animated line */}
          <div className="relative mt-6 h-1 w-12 rounded-full bg-green-500 transition-all duration-500 group-hover:w-full" />
        </div>
      </div>
    ))}
  </div>
</section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-center text-2xl font-bold md:text-3xl">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-xl bg-white p-5 shadow-sm">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-3 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Other services */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-center text-2xl font-bold">Other services</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {services.filter((x) => x.slug !== s.slug).map((x) => (
            <Link key={x.slug} href={`/services/${x.slug}`} className="rounded-full border border-green-600 px-5 py-2 text-green-700 hover:bg-green-600 hover:text-white">
              {x.name}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-800 px-4 py-14 text-center text-white">
        <h2 className="text-2xl font-bold">Have old solar panels?</h2>
        <p className="mt-2 text-green-100">Send us photos and your location.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href={WHATSAPP} className="rounded-full bg-white px-6 py-3 font-semibold text-green-800">WhatsApp</a>
          <a href="mailto:info@shamsheco.com" className="rounded-full border border-white px-6 py-3 font-semibold">Email us</a>
        </div>
      </section>
    </main>
  );
}