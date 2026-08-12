import { storyArc } from "@/data/demo";

export function StoryArc() {
  return (
    <section className="bg-sidebar px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan">
            The full growth loop
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Campaign → Lead → Deal → Invoice.{" "}
            <span className="text-gradient-cyan">Freya runs it all.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/55">
            Watch how Spring Bloom Sale turned into 18 leads, a $1,250 wedding
            deal with Priya Patel, and a $545 deposit invoice — all in one
            connected workflow.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {storyArc.map((item, i) => (
            <div
              key={item.step}
              className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/20 text-sm font-bold text-cyan">
                {i + 1}
              </div>
              <h3 className="text-lg font-bold text-white">{item.step}</h3>
              <p className="mt-2 text-sm text-white/55">{item.detail}</p>
              <div className="mt-4 rounded-xl border border-cyan/20 bg-cyan/10 px-3 py-2 text-sm font-semibold text-cyan">
                {item.result}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
