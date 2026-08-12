const quotes = [
  {
    name: "Joy",
    business: "Joy's Bakery",
    quote: "Freya posted for me, replied to customers, and chased an overdue invoice. I just approved everything.",
    avatar: "J",
    avatarBg: "from-pink to-coral",
    accent: "border-t-pink",
    tint: "card-tint-pink",
  },
  {
    name: "Olivia",
    business: "Brooks Law",
    quote: "A client asked about weekly breakfast on LinkedIn. Freya had the reply ready before I opened the app.",
    avatar: "O",
    avatarBg: "from-cyan-bright to-cyan",
    accent: "border-t-cyan",
    tint: "card-tint-cyan",
  },
  {
    name: "James",
    business: "Okafor Cafe",
    quote: "I needed wholesale leads. Freya found them and drafted the outreach. Saved me hours every week.",
    avatar: "J",
    avatarBg: "from-green-hot to-green",
    accent: "border-t-green",
    tint: "card-tint-green",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-orange/6 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            What business owners say
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <div
              key={q.name}
              className={`card-shadow rounded-2xl border border-t-4 p-6 transition-transform hover:-translate-y-1 ${q.accent} ${q.tint}`}
            >
              <p className="text-base leading-relaxed text-ink">&ldquo;{q.quote}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${q.avatarBg} text-sm font-bold text-white shadow-md`}
                >
                  {q.avatar}
                </div>
                <div>
                  <div className="font-bold text-ink">{q.name}</div>
                  <div className="text-sm text-muted">{q.business}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
