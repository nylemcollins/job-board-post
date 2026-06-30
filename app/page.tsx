import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ backgroundColor: '#faf7f2' }}>
      <div className="text-center px-6 max-w-3xl mx-auto">
        <p className="text-sm font-medium uppercase tracking-widest text-muted mb-4">Niagara student jobs</p>
        <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6 text-foreground">
          Hire local young people.
        </h1>
        <p className="text-lg text-muted mb-10 max-w-lg mx-auto">
          Post a job listing and reach motivated students and young workers in your area. Free, fast, and simple.
        </p>
        <Link
          href="/post"
          className="inline-block bg-teal hover:bg-teal-dark transition-colors text-white font-semibold px-8 py-4 rounded-full text-base"
        >
          Post a listing →
        </Link>
      </div>

      <p className="absolute bottom-6 text-xs text-muted">© {new Date().getFullYear()} All rights reserved.</p>
    </div>
  );
}
