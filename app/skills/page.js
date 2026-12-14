import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";

function Label(props) {
  return (
    <p className="font-mono text-xs text-gray-400 tracking-widest uppercase mb-4">
      {props.children}
    </p>
  );
}

function SkillTag(props) {
  return (
    <span className="text-xs font-mono text-gray-600 border border-gray-200 rounded-full px-3 py-1 hover:border-black hover:text-black transition">
      {props.children}
    </span>
  );
}

export default function SkillsPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-10 pt-24 pb-24">
      {/* Hero */}
      <section className="pb-20 border-b border-gray-100">
        <Label>01 — Technical Profile</Label>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.05]">
          Skills & Expertise
        </h1>
        <p className="text-gray-600 leading-relaxed max-w-xl">
          Engineering tools, analytical methods, and technical areas I am
          developing through academic work and practical projects.
        </p>
      </section>

      {/* 01 Structural Engineering */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <span className="font-mono text-xs text-gray-300">01</span>
          <h2 className="text-2xl font-semibold mt-2 mb-4">
            Structural Engineering
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-lg mb-8">
            Analysis and design concepts developed through structural modeling
            and reinforced concrete projects.
          </p>

          <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-3">
            Skills
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              "Structural Analysis",
              "Structural Modeling",
              "Seismic Analysis",
              "Reinforced Concrete Design",
              "Load Analysis",
              "Structural Design",
              "Structural Detailing",
            ].map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
          </div>

          <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-3">
            Tools &amp; Standards
          </p>
          <div className="flex flex-wrap gap-2">
            {["ETABS", "NBC 105", "IS 456", "IS 875", "IS 13920"].map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 02 GIS */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <span className="font-mono text-xs text-gray-300">02</span>
          <h2 className="text-2xl font-semibold mt-2 mb-4">
            GIS &amp; Geospatial Analysis
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-lg mb-8">
            Geospatial analysis applied to watershed, rainfall, terrain, and
            flood-risk assessment.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "QGIS",
              "GIS",
              "Spatial Analysis",
              "DEM Processing",
              "Watershed Analysis",
              "Rainfall Analysis",
              "Flood Risk Mapping",
              "Geospatial Visualization",
            ].map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 03 Engineering Software - featured */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <span className="font-mono text-xs text-gray-300">03</span>
          <h2 className="text-2xl font-semibold mt-2 mb-8">
            Engineering Software
          </h2>

          <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
            <div className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 group">
              <div>
                <h3 className="font-medium">ETABS</h3>
                <p className="text-sm text-gray-600">
                  Structural modeling, analysis, and reinforced concrete design
                </p>
              </div>
              <Link
                href="/projects/etabs-structural-analysis"
                className="text-sm text-black underline underline-offset-4 group-hover:text-gray-600 whitespace-nowrap"
              >
                View ETABS Project →
              </Link>
            </div>

            <div className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 group">
              <div>
                <h3 className="font-medium">QGIS</h3>
                <p className="text-sm text-gray-600">
                  GIS and spatial analysis
                </p>
              </div>
              <Link
                href="/projects/koshi-flood-risk"
                className="text-sm text-black underline underline-offset-4 group-hover:text-gray-600 whitespace-nowrap"
              >
                View QGIS Project →
              </Link>
            </div>

            <div className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-medium">AutoCAD</h3>
                <p className="text-sm text-gray-600">Engineering drafting</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 04 Digital */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <span className="font-mono text-xs text-gray-300">04</span>
          <h2 className="text-2xl font-semibold mt-2 mb-4">
            Digital &amp; Computational Engineering
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              "Digital Civil Engineering",
              "Engineering Visualization",
              "Data-driven Engineering Analysis",
              "Computational Approaches to Civil Engineering",
            ].map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Skills in Practice */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <Label>Skills in Practice</Label>
          <p className="text-gray-600 leading-relaxed max-w-lg mb-10">
            Rather than treating skills as a checklist, I apply them through
            engineering projects.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="font-semibold mb-3">
                Structural Analysis &amp; Design
              </h3>
              <div className="flex flex-wrap gap-2 mb-5">
                {[
                  "ETABS",
                  "Structural Analysis",
                  "Seismic Analysis",
                  "RC Design",
                  "NBC 105",
                  "IS 456",
                  "IS 875",
                  "IS 13920",
                ].map((s) => (
                  <SkillTag key={s}>{s}</SkillTag>
                ))}
              </div>
              <Link
                href="/projects/etabs-structural-analysis"
                className="text-sm text-black underline underline-offset-4 hover:text-gray-600"
              >
                View Project →
              </Link>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="font-semibold mb-3">
                Koshi River Basin Flood Risk Analysis
              </h3>
              <div className="flex flex-wrap gap-2 mb-5">
                {[
                  "QGIS",
                  "GIS",
                  "DEM",
                  "Rainfall Analysis",
                  "Spatial Analysis",
                  "Flood Risk Mapping",
                ].map((s) => (
                  <SkillTag key={s}>{s}</SkillTag>
                ))}
              </div>
              <Link
                href="/projects/koshi-flood-risk"
                className="text-sm text-black underline underline-offset-4 hover:text-gray-600"
              >
                View Project →
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Currently Developing */}
      <ScrollReveal>
        <section className="py-16">
          <h2 className="text-2xl font-semibold mb-8">Currently Developing</h2>
          <div className="flex flex-col divide-y divide-gray-100 border-t border-b border-gray-100">
            {[
              { label: "LEARNING", skill: "Advanced Structural Analysis" },
              { label: "LEARNING", skill: "Seismic Design" },
              { label: "DEVELOPING", skill: "GIS & Spatial Analysis" },
              {
                label: "EXPANDING",
                skill: "Digital / Computational Civil Engineering",
              },
              { label: "LEARNING", skill: "German Language" },
            ].map((item) => (
              <div key={item.skill} className="flex items-center gap-6 py-4">
                <span className="font-mono text-xs text-gray-400 w-24 shrink-0">
                  {item.label}
                </span>
                <span className="text-gray-700">{item.skill}</span>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
