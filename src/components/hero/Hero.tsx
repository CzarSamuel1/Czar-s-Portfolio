import Link from "next/link";
import { Clock } from "@/components/canvas/Clock";
import { Draggable } from "@/components/canvas/Draggable";
import { Sticky, Sticker } from "@/components/canvas/Sticky";
import { SwipeRow } from "@/components/canvas/SwipeRow";
import { WordReveal } from "@/components/canvas/WordReveal";

const notes = [
  {
    tone: "sage",
    rotate: -4,
    delay: 0.7,
    body: <>Designed and built the operational software behind <b>MickkyStore</b>.</>,
  },
  {
    tone: "note",
    rotate: 4,
    delay: 0.85,
    body: <>Built <b>IkejaHub</b>, a workspace for Nigerian gadget dealers.</>,
  },
] as const;

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-var(--header-h))] max-w-6xl flex-col items-center px-5 pb-20 pt-10 text-center md:px-6 md:pt-14">
      <Clock />

      <div className="mt-10 grid w-full items-end gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden justify-self-start lg:block">
          <Draggable rotate={notes[0].rotate} delay={notes[0].delay}>
            <Sticky tone={notes[0].tone} className="w-56 text-left">{notes[0].body}</Sticky>
          </Draggable>
        </div>
        <p className="hand text-3xl">
          my name is
          <span className="mx-auto mt-1 block h-[3px] w-24 rounded-full bg-[var(--color-ink)]" />
        </p>
        <div className="hidden justify-self-end lg:block">
          <Draggable rotate={notes[1].rotate} delay={notes[1].delay}>
            <Sticky tone={notes[1].tone} className="w-56 text-left">{notes[1].body}</Sticky>
          </Draggable>
        </div>
      </div>

      <h1 className="pixel relative mt-8 w-full max-w-5xl border border-[var(--color-sky)] px-3 py-5 text-[clamp(2.75rem,17vw,5rem)] md:px-8 md:py-7 md:text-[clamp(3rem,8.6vw,6.5rem)]">
        <WordReveal text="Samuel Monday" delay={0.3} stagger={0.22} wordClassName="block md:inline-block" />
        {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute size-2.5 border border-[var(--color-sky)] bg-white ${pos}`} />
        ))}
      </h1>

      <p className="mono mt-9 flex items-center gap-3 text-xs font-bold tracking-[0.16em] sm:text-sm sm:tracking-[0.2em]">
        <span className="size-3 rounded-full bg-[var(--color-sky)]" aria-hidden="true" />
        PRODUCT DESIGNER · PRODUCT BUILDER
      </p>

      <div className="mt-6 w-full lg:hidden">
        <SwipeRow>
          {notes.map((n) => (
            <Draggable key={n.tone} rotate={n.rotate} delay={n.delay} className="w-[78%] max-w-xs shrink-0 snap-center sm:w-64">
              <Sticky tone={n.tone} className="text-left">{n.body}</Sticky>
            </Draggable>
          ))}
        </SwipeRow>
      </div>

      <div className="relative mt-12 w-full max-w-3xl">
        <div className="mb-7 flex flex-wrap justify-center gap-4 2xl:contents">
          <Draggable rotate={-8} delay={1} className="2xl:absolute 2xl:-left-44 2xl:top-3">
            <Sticker color="var(--color-mustard)">FROM PROBLEM TO PRODUCT</Sticker>
          </Draggable>
          <Draggable rotate={6} delay={1.1} className="2xl:absolute 2xl:-right-36 2xl:-top-6">
            <Sticker color="var(--color-rose)" tail="right" className="!text-white">LAGOS · WAT</Sticker>
          </Draggable>
        </div>

        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.08] tracking-tight">
          <WordReveal text="I design and build digital products that make complex work easier." delay={1} stagger={0.075} />
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[var(--font-size-lg)] leading-relaxed text-[var(--color-ink-muted)]">
          I turn real business and user problems into clear experiences, thoughtful interfaces and working software, from the first flow to the finished product.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/work"
            className="mono inline-flex min-h-12 w-full items-center justify-center border-2 border-[var(--color-ink)] bg-[var(--color-ink)] px-6 py-3 text-xs font-bold tracking-[0.14em] text-white transition-transform hover:-translate-y-1 sm:w-auto"
          >
            EXPLORE SELECTED WORK ↗
          </Link>
          <Link
            href="/contact"
            className="mono inline-flex min-h-12 w-full items-center justify-center border-2 border-[var(--color-ink)] px-6 py-3 text-xs font-bold tracking-[0.14em] transition-colors hover:bg-white sm:w-auto"
          >
            LET’S TALK
          </Link>
        </div>
      </div>
    </section>
  );
}
