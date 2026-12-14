import ScrollReveal from "../../components/ScrollReveal";

export const metadata = {
  title: "Education — Nikesh Giri",
  description:
    "Academic background in Civil Engineering from Pulchowk Campus, Institute of Engineering, Tribhuvan University.",
};

function Label(props) {
  return (
    <p className="font-mono text-xs text-gray-400 tracking-widest uppercase mb-4">
      {props.children}
    </p>
  );
}

function TimelineEntry(props) {
  return (
    <div className="py-8 border-b border-gray-100 last:border-b-0">
      <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-2">
        {props.eyebrow}
      </p>
      <h3 className="font-medium text-lg mb-1">{props.title}</h3>
      {props.subtitle && <p className="text-gray-600">{props.subtitle}</p>}
      {props.meta && <p className="text-sm text-gray-500 mt-1">{props.meta}</p>}
    </div>
  );
}

export default function EducationPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-10 pt-24 pb-24">
      {/* Hero */}
      <section className="pb-20 border-b border-gray-100">
        <Label>04 — Education</Label>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.05]">
          Education
        </h1>
        <p className="text-gray-600 leading-relaxed max-w-xl">
          My academic journey in civil engineering, supported by relevant
          training and professional development.
        </p>
      </section>

      {/* Main degree - prominent */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <div className="border-l-2 border-black pl-6 md:pl-8">
            <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-3">
              Bachelor of Engineering
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              B.E. Civil Engineering
            </h2>
            <p className="text-lg text-gray-700 mb-1">
              Pulchowk Campus, Institute of Engineering
            </p>
            <p className="text-gray-500 mb-6">
              Tribhuvan University · Lalitpur, Nepal
            </p>
            <p className="font-mono text-sm text-gray-700">
              Academic Result — 77.5%
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Academic journey timeline */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <h2 className="text-2xl font-semibold mb-6">Academic Journey</h2>
          <div className="border-t border-gray-100">
            <TimelineEntry
              eyebrow="Higher Secondary Education (+2)"
              title="[Add college / institution name]"
              subtitle="[Add stream, e.g. Science]"
              meta="[Add year] · [Add result]"
            />
            <TimelineEntry
              eyebrow="Secondary Education Examination (SEE)"
              title="[Add school / institution name]"
              meta="[Add year] · [Add result]"
            />
          </div>
        </section>
      </ScrollReveal>

      {/* Training & Professional Development */}
      <ScrollReveal>
        <section className="py-16">
          <h2 className="text-2xl font-semibold mb-4">
            Training &amp; Professional Development
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-xl">
            [Add relevant training, courses, or workshops here — e.g. ETABS
            training, AutoCAD training, QGIS/GIS training, German language
            course — once available.]
          </p>
        </section>
      </ScrollReveal>
    </main>
  );
}
