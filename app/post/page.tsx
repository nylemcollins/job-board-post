import TallyEmbed from "../TallyEmbed";
import ScrollHeader from "../ScrollHeader";
import Link from "next/link";

export default function PostPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollHeader title="Post a listing" />

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-16 flex flex-col gap-16">
        <section>
          <Link href="/" className="text-sm text-muted hover:text-foreground transition-colors mb-6 inline-block">← Back</Link>
          <h1 className="text-2xl font-bold text-foreground leading-tight mb-4">
            Post a job listing.
          </h1>
          <p className="text-lg text-muted max-w-xl">
            Fill in the form below and we'll have your listing live within 24 hours.
          </p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted mb-6">How it works</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-teal text-white text-sm font-semibold flex items-center justify-center">1</span>
              <div>
                <p className="font-medium text-foreground">Fill in the form</p>
                <p className="text-sm text-muted mt-0.5">Job details, pay, hours, and how candidates should apply.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-teal text-white text-sm font-semibold flex items-center justify-center">2</span>
              <div>
                <p className="font-medium text-foreground">We review it</p>
                <p className="text-sm text-muted mt-0.5">We'll give your listing a quick polish and publish within 24 hours.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-teal text-white text-sm font-semibold flex items-center justify-center">3</span>
              <div>
                <p className="font-medium text-foreground">Candidates apply</p>
                <p className="text-sm text-muted mt-0.5">Applicants contact you directly — no middleman, no dashboard.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">Your listing</h2>
          <p className="text-sm text-muted mb-8">Takes about 3 minutes. All listings are reviewed before going live.</p>
          <TallyEmbed />
        </section>
      </main>

      <footer className="border-t border-border px-6 py-6">
        <p className="text-sm text-muted max-w-3xl mx-auto">© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}
