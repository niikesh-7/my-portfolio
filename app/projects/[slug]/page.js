import { projects, getProjectBySlug } from "../../../lib/projectsData";
import { getPublicFiles } from "../../../lib/getPublicFiles";
import ScrollReveal from "../../../components/ScrollReveal";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.metaTitle || project.title,
    description: project.shortDescription,
  };
}

function Section(props) {
  return (
    <ScrollReveal>
      <section className="py-10 border-t border-gray-100">
        <h2 className="text-xl font-semibold mb-4">{props.title}</h2>
        {props.children}
      </section>
    </ScrollReveal>
  );
}

function Content(props) {
  if (Array.isArray(props.value)) {
    return (
      <ul className="list-disc pl-5 space-y-2 text-gray-600 leading-relaxed max-w-2xl">
        {props.value.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    );
  }
  return (
    <p className="text-gray-600 leading-relaxed max-w-2xl">{props.value}</p>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();
  const files = await getPublicFiles(project.slug);

  return (
    <main className="max-w-4xl mx-auto px-6 md:px-10 pt-24 pb-24">
      <ScrollReveal>
        <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-4">
          {project.number} — {project.category}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          {project.title}
        </h1>
        <p className="text-gray-600 leading-relaxed max-w-2xl mb-4">
          {project.shortDescription}
        </p>
        <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-16">
          {project.software}
        </p>
      </ScrollReveal>

      <Section title="Overview">
        <Content value={project.overview} />
        {project.keyFacts && (
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-4 mt-8 max-w-2xl">
            {project.keyFacts.map((f) => (
              <div key={f[0]}>
                <dt className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-1">
                  {f[0]}
                </dt>
                <dd className="text-gray-700 text-sm">{f[1]}</dd>
              </div>
            ))}
          </dl>
        )}
      </Section>

      <Section title="Objective">
        <Content value={project.objective} />
      </Section>

      <Section title="Methodology">
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {project.methodology.map((step, i) => (
            <span key={step} className="flex items-center gap-3">
              <span className="font-mono text-sm text-gray-700 border border-gray-200 rounded-full px-4 py-2">
                {step}
              </span>
              {i < project.methodology.length - 1 && (
                <span className="text-gray-300">→</span>
              )}
            </span>
          ))}
        </div>
        {project.methodologyDetails && (
          <ol className="divide-y divide-gray-100 border-t border-b border-gray-100 max-w-2xl">
            {project.methodologyDetails.map((text, i) => (
              <li
                key={i}
                className="py-4 flex flex-col sm:flex-row gap-1 sm:gap-6"
              >
                <span className="font-mono text-xs text-gray-400 uppercase tracking-wide w-28 shrink-0 pt-1">
                  {project.methodology[i]}
                </span>
                <span className="text-sm text-gray-600 leading-relaxed">
                  {text}
                </span>
              </li>
            ))}
          </ol>
        )}
      </Section>

      <Section title="Tools & Standards">
        <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-2">
          Software
        </p>
        <p className="text-gray-700 mb-4">{project.software}</p>
        {project.standards.length > 0 && (
          <div>
            <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-2">
              Standards
            </p>
            <p className="text-gray-700">{project.standards.join(", ")}</p>
          </div>
        )}
      </Section>

      <Section title="My Work">
        <Content value={project.myWork} />
      </Section>

      <Section title="Results">
        {project.resultsTable && (
          <div className="overflow-x-auto mb-8 max-w-2xl">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  {project.resultsTable.head.map((h) => (
                    <th
                      key={h}
                      className="py-3 pr-6 font-mono text-xs text-gray-400 uppercase tracking-wide font-normal"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {project.resultsTable.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={
                          i === 0
                            ? "py-3 pr-6 text-gray-700"
                            : "py-3 pr-6 text-gray-600"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Content value={project.results} />
      </Section>

      <Section title="Gallery">
        <div className="grid sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="aspect-video bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center"
            >
              <span className="font-mono text-xs text-gray-300 tracking-wide">
                IMAGE PLACEHOLDER
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Project Files">
        {files.length === 0 ? (
          <p className="text-sm text-gray-500">
            No public files available yet.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {files.map((f) => (
              <div
                key={f.id}
                className="border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-medium text-sm">{f.file_name}</p>
                  <p className="text-xs text-gray-500">
                    {f.file_type} · {(f.file_size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  {f.description && (
                    <p className="text-sm text-gray-600 mt-1">
                      {f.description}
                    </p>
                  )}
                </div>
                <a
                  href={"/api/files/" + f.id + "/download"}
                  className="text-xs border border-gray-300 rounded-full px-4 py-2 hover:border-black transition"
                >
                  Download
                </a>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="What I Learned">
        <Content value={project.learned} />
      </Section>

      <Section title="Future Improvements">
        <Content value={project.improvements} />
      </Section>
    </main>
  );
}
