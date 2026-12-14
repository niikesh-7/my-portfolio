import Link from "next/link";
import fs from "fs";
import path from "path";
import ScrollReveal from "../../components/ScrollReveal";

export const metadata = {
  title: "Resume — Nikesh Giri",
  description:
    "Resume of Nikesh Giri, Civil Engineering graduate with a focus on structural engineering, GIS, and digital civil engineering.",
};

function Label(props) {
  return (
    <p className="font-mono text-xs text-gray-400 tracking-widest uppercase mb-4">
      {props.children}
    </p>
  );
}

export default function ResumePage() {
  const resumePath = path.join(process.cwd(), "public", "resume.pdf");
  const hasResume = fs.existsSync(resumePath);

  return (
    <main className="max-w-4xl mx-auto px-6 md:px-10 pt-24 pb-24">
      {/* Hero */}
      <section className="pb-16 border-b border-gray-100">
        <Label>06 — Resume</Label>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.05]">
          Resume
        </h1>

        <p className="text-gray-600 leading-relaxed max-w-xl mb-10">
          A concise overview of my education, technical skills, projects, and
          engineering background.
        </p>

        <div className="flex flex-wrap gap-4">
          {hasResume ? (
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition"
            >
              Download CV
            </a>
          ) : (
            <span
              className="px-6 py-3 bg-gray-200 text-gray-400 rounded-full font-medium cursor-not-allowed"
              aria-disabled="true"
            >
              Download CV (coming soon)
            </span>
          )}

          <Link
            href="/contact"
            className="px-6 py-3 border border-gray-300 rounded-full font-medium hover:border-black transition"
          >
            Contact Me
          </Link>
        </div>
      </section>

      {/* CV Preview */}
      <ScrollReveal>
        <section className="py-16 border-b border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold">CV Preview</h2>

            {hasResume && (
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-black underline underline-offset-4 transition"
              >
                Open in new tab ↗
              </a>
            )}
          </div>

          {hasResume ? (
            <div className="w-full max-w-2xl mx-auto rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ease-out">
              <div className="flex items-center gap-2 px-5 py-3 bg-gradient-to-b from-gray-50 to-gray-100 border-b border-gray-200">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />

                <span className="ml-3 font-mono text-xs text-gray-400 tracking-wide">
                  resume.pdf
                </span>
              </div>

              <iframe
                src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
                className="w-full block bg-white"
                style={{ height: "80vh" }}
                title="Resume PDF preview"
              />
            </div>
          ) : (
            <div className="max-w-2xl mx-auto border border-dashed border-gray-300 rounded-2xl py-24 flex flex-col items-center justify-center text-center px-6">
              <p className="font-mono text-xs text-gray-400 uppercase tracking-wide mb-3">
                No CV Uploaded Yet
              </p>

              <p className="text-gray-600 leading-relaxed max-w-sm">
                The CV PDF will appear here once added. It will be viewable
                directly on this page and available to download.
              </p>
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* Final CTA */}
      <ScrollReveal>
        <section className="py-24 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Let&apos;s connect
          </h2>

          <p className="text-gray-600 mb-8">
            Interested in my background or engineering work?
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
              Contact Me
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
