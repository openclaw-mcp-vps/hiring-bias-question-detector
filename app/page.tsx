export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">For HR Managers & Hiring Teams</span>
        <h1 className="text-4xl font-bold text-white leading-tight">
          Flag Potentially Biased<br />Interview Questions
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          Paste your interview questions and get instant AI-powered analysis detecting unconscious bias, legal risks, and discriminatory language — with severity scores and rewrite suggestions.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $14/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            See how it works
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-6 mt-4 text-sm text-[#8b949e]">
          <span>✓ Real-time analysis</span>
          <span>✓ Legal risk flags</span>
          <span>✓ Rewrite suggestions</span>
          <span>✓ Export clean sets</span>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="flex flex-col gap-8">
        <h2 className="text-2xl font-bold text-white text-center">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Paste Questions", desc: "Drop your interview questions into the editor — one per line or as a full list." },
            { step: "2", title: "Get Instant Analysis", desc: "AI scans for age, gender, race, religion, disability bias and legal red flags with severity scores." },
            { step: "3", title: "Export Clean Set", desc: "Accept suggestions, rewrite flagged questions, and export a bias-free question set as PDF or CSV." }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-3">
              <span className="text-[#58a6ff] text-2xl font-bold">{step}</span>
              <h3 className="text-white font-semibold">{title}</h3>
              <p className="text-[#8b949e] text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-8 items-center">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 w-full max-w-sm flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest">Pro Plan</span>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-bold text-white">$14</span>
              <span className="text-[#8b949e] mb-1">/month</span>
            </div>
            <p className="text-[#8b949e] text-sm">Everything you need to run bias-free interviews.</p>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {[
              "Unlimited question scans",
              "AI bias & legal risk detection",
              "Severity scoring per question",
              "Rewrite suggestions",
              "PDF & CSV export",
              "Team sharing (up to 5 seats)",
              "Priority email support"
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-center transition-colors"
          >
            Get Started — $14/mo
          </a>
          <p className="text-[#8b949e] text-xs text-center">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "What types of bias does it detect?",
              a: "The tool flags questions that may reveal bias related to age, gender, race, religion, national origin, disability, marital status, and pregnancy — covering major EEOC-protected categories and common unconscious bias patterns."
            },
            {
              q: "Is this a substitute for legal advice?",
              a: "No. The detector is a practical screening aid to help teams self-audit before interviews. For compliance decisions, always consult qualified employment counsel."
            },
            {
              q: "Can I use it with my existing ATS or question bank?",
              a: "Yes. You can paste questions from any source — Google Docs, Notion, Greenhouse, Lever, or plain text. Export the cleaned set back to wherever you need it."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-2">
              <h3 className="text-white font-semibold">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Hiring Bias Question Detector. Built for fair hiring.
      </footer>

    </main>
  );
}
