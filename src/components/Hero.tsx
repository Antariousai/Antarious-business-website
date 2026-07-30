import { posts, APP_URL } from "@/data/demo";
import { FreyaAvatar } from "@/components/FreyaAvatar";

const postImages: Record<string, string> = {
  Instagram: "/images/bakery-post.jpg",
  Facebook: "/images/sourdough-post.jpg",
};

const freyaTasks = [
  {
    type: "Reply",
    from: "Customer on Facebook",
    channel: "Message",
    preview: "Can I get a dessert table quote?",
    freyaAction: "Freya wrote the reply",
    initials: "💬",
    accent: "from-cyan-bright to-cyan",
    border: "border-l-cyan",
    footer: "bg-cyan/8",
    bar: "from-cyan/80 to-cyan/20",
    float: "hero-float-1",
    tilt: "-rotate-2 sm:-rotate-3",
    offset: "-translate-y-2 sm:-translate-y-6",
  },
  {
    type: "Outreach",
    from: "New lead on LinkedIn",
    channel: "Sales",
    preview: "Looking for wholesale pastries",
    freyaAction: "Freya wrote outreach",
    initials: "📩",
    accent: "from-orange-hot to-orange",
    border: "border-l-orange",
    footer: "bg-orange/8",
    bar: "from-orange-hot/80 to-orange/20",
    float: "hero-float-2",
    tilt: "rotate-1 sm:rotate-2",
    offset: "translate-y-3 sm:translate-y-8",
  },
  {
    type: "Lead",
    from: "Comment on Instagram",
    channel: "New customer",
    preview: "Can you cater our office party?",
    freyaAction: "Freya saved as lead",
    initials: "🎯",
    accent: "from-pink-hot to-pink",
    border: "border-l-pink",
    footer: "bg-pink/8",
    bar: "from-pink-hot/80 to-pink/20",
    float: "hero-float-3",
    tilt: "rotate-2 sm:rotate-3",
    offset: "-translate-y-1 sm:-translate-y-4",
  },
  {
    type: "Invoice",
    from: "Overdue payment",
    channel: "Money",
    preview: "$640 invoice is 2 weeks late",
    freyaAction: "Freya wrote a reminder",
    initials: "💰",
    accent: "from-green-hot to-green",
    border: "border-l-green",
    footer: "bg-green/8",
    bar: "from-green-hot/80 to-green/20",
    float: "hero-float-4",
    tilt: "-rotate-1 sm:-rotate-2",
    offset: "translate-y-4 sm:translate-y-10",
  },
];

const platformIcon = (platform: string) => {
  const base = "h-3.5 w-3.5";
  if (platform === "Instagram") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  if (platform === "Facebook") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  return (
    <svg className={base} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
};

function PostCard({
  post,
  className = "",
  delay = "0s",
}: {
  post: (typeof posts)[number];
  className?: string;
  delay?: string;
}) {
  const photo = postImages[post.platform];

  return (
    <article
      className={`feed-card hero-post animate-slide-up ${className}`}
      style={{ animationDelay: delay }}
    >
      <header className="flex items-center gap-2.5 px-4 pt-4 pb-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-hot to-orange text-[11px] font-bold text-white ring-2 ring-white">
          JB
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[13px] font-bold text-ink">joys_bakery</span>
            <span className="text-muted-light">{platformIcon(post.platform)}</span>
          </div>
          <div className="text-[10px] text-muted-light">via Freya</div>
        </div>
      </header>

      <div className="relative mx-4 aspect-square overflow-hidden rounded-xl bg-black/5">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={post.caption}
            className="absolute inset-0 block h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        )}
        {post.status === "Published" && (
          <span className="absolute left-2 top-2 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
            LIVE
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 px-4 py-2.5">
        <HeartIcon filled={post.status === "Published"} />
        <CommentIcon />
        <ShareIcon />
      </div>

      <p className="line-clamp-2 px-4 pb-4 text-[11px] leading-relaxed text-ink/75">
        <span className="font-bold text-ink">{post.likes} likes</span>
        {" · "}
        <span className="font-semibold text-ink">joys_bakery</span> {post.caption}
      </p>
    </article>
  );
}

function FreyaTaskCard({
  task,
  className = "",
  delay = "0s",
}: {
  task: (typeof freyaTasks)[number];
  className?: string;
  delay?: string;
}) {
  return (
    <div className={`${task.float} ${task.offset} ${className}`} style={{ animationDelay: delay }}>
      <div
        className={`group/task task-card animate-slide-up border-l-[3px] transition-transform duration-500 hover:z-20 hover:scale-[1.03] hover:shadow-xl ${task.border} ${task.tilt}`}
        style={{ animationDelay: delay }}
      >
      <div className={`h-0.5 w-full bg-gradient-to-r ${task.bar}`} aria-hidden />
      <div className="flex items-center justify-between gap-2 px-3 pt-2.5 pb-1.5">
        <span className="rounded-md bg-black/4 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted">
          {task.type}
        </span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-online opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-online" />
        </span>
      </div>

      <div className="flex items-center gap-2 px-3 pb-2">
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${task.accent} text-sm`}
        >
          {task.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-bold text-ink">{task.from}</div>
          <div className="text-[10px] text-muted-light">{task.channel}</div>
        </div>
      </div>

      <p className="px-3 pb-2.5 text-[11px] leading-snug text-ink/70">{task.preview}</p>

      <div className={`border-t border-black/5 px-3 py-2 ${task.footer}`}>
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-cyan-bright">
          <FreyaAvatar size={16} className="ring-1 ring-white/80" />
          {task.freyaAction}
        </div>
      </div>
      </div>
    </div>
  );
}

function HeartIcon({ filled }: { filled?: boolean }) {
  return (
    <svg
      className={`h-[18px] w-[18px] ${filled ? "fill-pink-hot text-pink-hot" : "text-ink"}`}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </svg>
  );
}

export function Hero() {
  const featuredPost = posts[0];
  const leftTasks = freyaTasks.slice(0, 2);
  const rightTasks = freyaTasks.slice(2, 4);

  return (
    <section
      id="hero"
      data-hero-theme="vibrant"
      className="hero-vibrant relative overflow-hidden pb-0 pt-20 sm:pt-24"
    >
      <div className="hero-vibrant-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-pink/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-cyan/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-32 left-1/4 h-80 w-80 rounded-full bg-green/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-1/3 h-64 w-64 rounded-full bg-orange/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:pb-20">
        {/* Headline */}
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-block rounded-full border border-cyan/30 bg-white/70 px-4 py-1.5 text-sm font-semibold text-cyan-bright shadow-sm backdrop-blur-sm">
            Your AI team inside Antarious
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
            You do what you love.
            <br />
            Let <span className="text-gradient-vibrant">Freya</span> handle the rest.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Freya runs your marketing, sales, and Finance — you just review and approve.
          </p>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <FreyaAvatar size={40} className="ring-2 ring-white shadow-md" />
            <p className="text-sm font-medium text-muted">
              Antarious AI is the app · Freya is your ultimate manager.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={APP_URL}
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-8 py-3.5 text-sm font-bold text-white btn-glow-cyan transition-transform hover:scale-105 sm:w-auto"
            >
              Get started free →
            </a>
            <a
              href="#features"
              className="inline-flex w-full items-center justify-center rounded-full border border-black/10 bg-white/80 px-8 py-3.5 text-sm font-semibold text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-white sm:w-auto"
            >
              See what Freya does
            </a>
          </div>
        </div>

        {/* Feed showcase */}
        <div className="hero-orbit relative z-10 mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="mb-6 flex flex-col items-center gap-2 sm:mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-ink shadow-sm backdrop-blur-sm">
              <span className="text-gradient-vibrant">✨ Freya at work</span>
              <span className="h-1 w-1 rounded-full bg-muted/40" aria-hidden />
              <span className="text-cyan-bright">4 drafts ready</span>
            </span>
            <p className="text-sm text-muted">While you run the bakery, Freya handles everything else</p>
          </div>

          <div className="hero-showcase-glow pointer-events-none absolute inset-0" />
          <div className="hero-orbit-ring pointer-events-none absolute left-1/2 top-1/2 hidden h-[min(92vw,420px)] w-[min(92vw,620px)] -translate-x-1/2 -translate-y-[42%] rounded-[50%] border border-dashed border-cyan/25 sm:block" aria-hidden />

          <svg
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[min(70vw,320px)] w-[min(95vw,680px)] -translate-x-1/2 -translate-y-1/2 text-cyan/25 sm:block"
            viewBox="0 0 680 320"
            fill="none"
            aria-hidden
          >
            <path d="M340 160 Q220 90 120 70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" />
            <path d="M340 160 Q220 230 120 250" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" />
            <path d="M340 160 Q460 90 560 70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" />
            <path d="M340 160 Q460 230 560 250" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" />
          </svg>

          {/* Desktop / tablet orbit */}
          <div className="relative hidden items-center justify-center gap-3 sm:flex md:gap-6 lg:gap-10">
            <div className="flex w-[168px] shrink-0 flex-col gap-5 md:w-[200px] md:gap-7">
              {leftTasks.map((task, i) => (
                <FreyaTaskCard key={task.from} task={task} delay={`${0.2 + i * 0.12}s`} />
              ))}
            </div>

            <div className="relative z-10 shrink-0">
              <div className="hero-post-pulse pointer-events-none absolute -inset-1 rounded-[1.75rem] sm:-inset-1.5" aria-hidden />
              <div className="hero-post-ring pointer-events-none absolute -inset-3 rounded-[1.75rem] sm:-inset-4" />
              <PostCard post={featuredPost} delay="0.08s" className="relative z-10 shadow-2xl" />
            </div>

            <div className="flex w-[168px] shrink-0 flex-col gap-5 md:w-[200px] md:gap-7">
              {rightTasks.map((task, i) => (
                <FreyaTaskCard key={task.from} task={task} delay={`${0.44 + i * 0.12}s`} />
              ))}
            </div>
          </div>

          {/* Mobile stack */}
          <div className="flex flex-col items-center gap-5 sm:hidden">
            <div className="relative">
              <div className="hero-post-pulse pointer-events-none absolute -inset-1 rounded-[1.75rem]" aria-hidden />
              <div className="hero-post-ring pointer-events-none absolute -inset-3 rounded-[1.75rem]" />
              <PostCard post={featuredPost} delay="0.08s" className="relative z-10" />
            </div>
            <div className="grid w-full max-w-sm grid-cols-2 gap-3">
              {freyaTasks.map((task, i) => (
                <FreyaTaskCard
                  key={task.from}
                  task={task}
                  delay={`${0.15 + i * 0.08}s`}
                  className="max-sm:animate-none !translate-y-0"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Simple flow strip */}
        <div className="relative z-10 mx-auto mt-8 flex max-w-lg flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-3">
          {[
            { step: "Freya drafts it", bg: "from-cyan/20 to-cyan/10", border: "border-cyan/40", color: "text-cyan-bright" },
            { step: "You tap Approve", bg: "from-orange/20 to-orange/10", border: "border-orange/40", color: "text-orange" },
            { step: "Done", bg: "from-pink/20 to-pink/10", border: "border-pink/40", color: "text-pink-hot" },
          ].map((item, i) => (
            <span key={item.step} className="flex items-center gap-2 sm:gap-3">
              <span
                className={`rounded-full border bg-gradient-to-r bg-white/60 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm sm:text-sm ${item.border} ${item.bg} ${item.color}`}
              >
                {item.step}
              </span>
              {i < 2 && <span className="text-muted/30">→</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="relative h-16 bg-page">
        <svg
          className="absolute -top-px w-full text-page"
          viewBox="0 0 1440 64"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" />
        </svg>
      </div>
    </section>
  );
}
