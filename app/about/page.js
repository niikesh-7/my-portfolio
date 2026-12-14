import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";

export const metadata = {
  title: "About — Nikesh Giri",
  description:
    "Civil Engineering graduate from Pulchowk Campus with a focus on structural engineering, GIS, and digital civil engineering.",
};

function Label(props) {
  return (
    <p className="font-mono text-xs text-gray-400 tracking-widest uppercase mb-4">
      {props.children}
    </p>
  );
}

const directionAreas = [
  {
    number: "01",
    title: "Structural Engineering",
    desc: "Structural analysis, seismic analysis, reinforced concrete design, modeling and detailing.",
  },
  {
    number: "02",
    title: "GIS & Geospatial Analysis",
    desc: "Spatial analysis, DEM processing, watershed analysis, rainfall analysis and flood-risk mapping.",
  },
  {
    number: "03",
    title: "Digital Civil Engineering",
    desc: "Exploring computational and digital methods that can improve engineering analysis, visualization and workflows.",
  },
];

const principles = [
  "Understand the fundamentals.",
  "Use the right tools.",
  "Question the results.",
  "Keep learning.",
];

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-10 pt-24 pb-24">
      {/* Hero */}
      <section className="pb-20 border-b border-gray-100">
        <Label>02 — About</Label>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-[1.1] max-w-2xl">
          Engineering with a focus on structures, analysis, and digital methods.
        </h1>
        <p className="text-gray-600 leading-relaxed max-w-xl">
          I am a Civil Engineering graduate from Pulchowk Campus, with a strong
          interest in structural engineering, seismic analysis and design, GIS,
          and digital approaches to civil engineering.
        </p>
      </section>

      {/* Introduction + photo */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 order-2 md:order-1">
            <h2 className="text-2xl font-semibold mb-5">About Me</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              I am a Civil Engineering graduate from Pulchowk Campus, Tribhuvan
              University. My main engineering interest is structural
              engineering, particularly structural analysis, seismic analysis,
              reinforced concrete design, and structural detailing.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              I have worked on an ETABS-based structural analysis and design
              project using engineering standards including NBC 105, IS 456, IS
              875, and IS 13920. I have also worked on a Koshi River Basin
              flood-risk GIS project using QGIS and spatial/geospatial analysis.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I am interested in the intersection of civil engineering and
              digital/computational methods, and I am continuing to develop my
              technical skills and engineering knowledge.
            </p>
          </div>

          <div className="order-1 md:order-2">
            <div className="aspect-[3/4] bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center">
              <span className="font-mono text-xs text-gray-300 tracking-wide text-center px-4">
                PHOTO PLACEHOLDER
              </span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Where I'm Heading */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <h2 className="text-2xl font-semibold mb-10">
            Where I&apos;m Heading
          </h2>
          <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
            {directionAreas.map((f) => (
              <div
                key={f.number}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 py-6"
              >
                <span className="font-mono text-xs text-gray-400 w-10 shrink-0 pt-1">
                  {f.number}
                </span>
                <div>
                  <h3 className="font-medium mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed max-w-xl">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* How I Approach Engineering */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <h2 className="text-2xl font-semibold mb-6">
            How I Approach Engineering
          </h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {principles.map((p) => (
              <span
                key={p}
                className="text-sm font-medium text-gray-700 border border-gray-200 rounded-full px-4 py-2"
              >
                {p}
              </span>
            ))}
          </div>
          <p className="text-gray-600 leading-relaxed max-w-xl">
            I aim to combine engineering fundamentals with analytical software
            and real-world data, rather than relying only on software outputs.
          </p>
        </section>
      </ScrollReveal>

      {/* Looking Ahead */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <h2 className="text-2xl font-semibold mb-4">Looking Ahead</h2>
          <p className="text-gray-600 leading-relaxed max-w-xl">
            I am preparing to deepen my knowledge in structural engineering,
            seismic design, GIS, and digital/computational civil engineering,
            while continuing to build practical project experience.
          </p>
        </section>
      </ScrollReveal>

      {/* Final CTA */}
      <ScrollReveal>
        <section className="py-24 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Interested in my work?
          </h2>
          <p className="text-gray-600 mb-8">
            Explore my projects, technical skills, and engineering background.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/projects"
              className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-gray-300 rounded-full font-medium hover:border-black transition"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
