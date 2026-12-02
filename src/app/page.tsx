import Link from 'next/link';
import MacbookArtwork from '@/components/macbook-artwork';

const highlights = [
  {
    title: 'A display that draws you in.',
    description:
      'Vivid visuals bring your photos, projects, and favorite stories into clear focus.',
  },
  {
    title: 'Comfort in every detail.',
    description: 'A considered keyboard and spacious trackpad make everyday moments feel natural.',
  },
  {
    title: 'Ready to come along.',
    description: 'Take your work, creativity, and curiosity with you, wherever the day leads.',
  },
];

export default function HomePage() {
  return (
    <main className="bg-background text-foreground min-h-screen overflow-x-clip">
      <header className="mx-auto flex max-w-7xl items-center px-6 py-6 md:px-10">
        <Link
          aria-label="MacBook home"
          className="font-heading hover:text-muted-foreground focus-visible:ring-ring inline-flex min-h-11 items-center text-lg font-semibold tracking-tight transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          href="#top"
        >
          MacBook
        </Link>
      </header>

      <section
        aria-labelledby="hero-title"
        className="relative isolate px-6 pt-16 pb-12 text-center md:px-10 md:pt-24 md:pb-16"
        id="top"
      >
        <div
          aria-hidden="true"
          className="from-muted/70 via-background to-background absolute inset-x-0 top-0 -z-10 h-[42rem] bg-linear-to-b"
        />
        <div className="mx-auto max-w-4xl motion-safe:animate-[fade-up_240ms_ease-out_both] motion-reduce:animate-none">
          <h1
            className="font-heading text-4xl leading-10 font-semibold tracking-tight text-balance md:text-5xl md:leading-[52px]"
            id="hero-title"
          >
            A little more room
            <span className="block">to think bigger.</span>
          </h1>
          <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-base leading-7 text-pretty">
            Meet the beautifully considered laptop that gives your next good idea a place to begin.
          </p>
          <Link
            className="rounded-control bg-primary text-primary-foreground focus-visible:ring-ring mt-8 inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-base font-medium transition-[opacity,transform] duration-150 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
            href="#features"
          >
            Explore the details
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mx-auto mt-12 max-w-5xl motion-safe:animate-[fade-up_240ms_ease-out_80ms_both] motion-reduce:animate-none md:mt-16">
          <MacbookArtwork />
        </div>
      </section>

      <section
        aria-labelledby="features-title"
        className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24"
        id="features"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl"
            id="features-title"
          >
            Good ideas deserve space to grow.
          </h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-2xl text-base leading-7 text-pretty">
            From the first note to the final detail, MacBook brings a thoughtful everyday experience
            to the things you want to do.
          </p>
        </div>

        <div className="border-border mt-16 grid gap-8 border-t pt-8 md:grid-cols-3">
          {highlights.map(({ title, description }) => (
            <article className="pt-2" key={title}>
              <span aria-hidden="true" className="bg-accent mb-6 block h-px w-10" />
              <h3 className="font-heading text-xl leading-7 font-semibold text-balance">{title}</h3>
              <p className="text-muted-foreground mt-4 text-base leading-7 text-pretty">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
