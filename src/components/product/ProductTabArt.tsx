"use client";

const FINANCE_DEMO_VIDEO = "/videos/freya-money-demo.mp4";
const POSTS_DEMO_VIDEO = "/videos/freya-social-demo.mp4";
const MESSAGES_DEMO_VIDEO = "/videos/freya-messages-demo.mp4";
const CUSTOMERS_DEMO_VIDEO = "/videos/freya-customers-demo.mp4";

function MoneyScene() {
  return (
    <div className="product-scene flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-black/8 bg-white shadow-inner">
      <div className="shrink-0 border-b border-black/5 bg-[#f8fafc] px-3 py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-green">Live demo</p>
        <p className="text-[11px] font-extrabold leading-snug text-ink sm:text-xs">
          Watch Freya chase overdue invoices
        </p>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#0b131e] p-1.5 sm:p-2">
        <video
          className="h-full w-full rounded-lg object-contain"
          src={FINANCE_DEMO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Freya money demo — tracking cash and chasing overdue invoices"
        />
      </div>

      <div className="shrink-0 border-t border-black/6 bg-white px-3 py-2.5 sm:px-3.5">
        <p className="text-[10px] font-extrabold leading-snug text-green sm:text-[11px]">
          Freya tracks your cash and drafts payment reminders
        </p>
        <p className="mt-1 text-[10px] leading-snug text-muted sm:text-[11px]">
          <span className="mr-1 rounded bg-green/15 px-1 py-px text-[9px] font-bold text-green">Freya</span>
          Flags overdue invoices & writes the nudge
          <span className="mx-1 text-muted/40">·</span>
          <span className="mr-1 rounded bg-black/8 px-1 py-px text-[9px] font-bold text-ink">You</span>
          Tap Approve & send
        </p>
      </div>
    </div>
  );
}

function PostsScene() {
  return (
    <div className="product-scene flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-black/8 bg-white shadow-inner">
      <div className="shrink-0 border-b border-black/5 bg-[#f8fafc] px-3 py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-pink-hot">Live demo</p>
        <p className="text-[11px] font-extrabold leading-snug text-ink sm:text-xs">
          Watch Freya draft and publish a post
        </p>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#0b131e] p-1.5 sm:p-2">
        <video
          className="h-full w-full rounded-lg object-contain"
          src={POSTS_DEMO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Freya social posts demo — creating and publishing content"
        />
      </div>

      <div className="shrink-0 border-t border-black/6 bg-white px-3 py-2.5 sm:px-3.5">
        <p className="text-[10px] font-extrabold leading-snug text-pink-hot sm:text-[11px]">
          Tell Freya your idea — she writes the caption
        </p>
        <p className="mt-1 text-[10px] leading-snug text-muted sm:text-[11px]">
          <span className="mr-1 rounded bg-pink/15 px-1 py-px text-[9px] font-bold text-pink-hot">Freya</span>
          Drafts the post & schedules it
          <span className="mx-1 text-muted/40">·</span>
          <span className="mr-1 rounded bg-black/8 px-1 py-px text-[9px] font-bold text-ink">You</span>
          Add your photo and tap Publish
        </p>
      </div>
    </div>
  );
}

function MessagesScene() {
  return (
    <div className="product-scene flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-black/8 bg-white shadow-inner">
      <div className="shrink-0 border-b border-black/5 bg-[#f8fafc] px-3 py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-bright">Live demo</p>
        <p className="text-[11px] font-extrabold leading-snug text-ink sm:text-xs">
          Watch Freya draft a customer reply
        </p>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#0b131e] p-1.5 sm:p-2">
        <video
          className="h-full w-full rounded-lg object-contain"
          src={MESSAGES_DEMO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Freya messages demo — drafting and sending customer replies"
        />
      </div>

      <div className="shrink-0 border-t border-black/6 bg-white px-3 py-2.5 sm:px-3.5">
        <p className="text-[10px] font-extrabold leading-snug text-cyan-bright sm:text-[11px]">
          Every DM gets a reply drafted in your voice
        </p>
        <p className="mt-1 text-[10px] leading-snug text-muted sm:text-[11px]">
          <span className="mr-1 rounded bg-cyan/15 px-1 py-px text-[9px] font-bold text-cyan-bright">Freya</span>
          Drafts every customer reply
          <span className="mx-1 text-muted/40">·</span>
          <span className="mr-1 rounded bg-black/8 px-1 py-px text-[9px] font-bold text-ink">You</span>
          Review and tap Approve & send
        </p>
      </div>
    </div>
  );
}

function CustomersScene() {
  return (
    <div className="product-scene flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-black/8 bg-white shadow-inner">
      <div className="shrink-0 border-b border-black/5 bg-[#f8fafc] px-3 py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-orange">Live demo</p>
        <p className="text-[11px] font-extrabold leading-snug text-ink sm:text-xs">
          Watch Freya find leads and move deals
        </p>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#0b131e] p-1.5 sm:p-2">
        <video
          className="h-full w-full rounded-lg object-contain"
          src={CUSTOMERS_DEMO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Freya customers demo — finding leads and managing deals"
        />
      </div>

      <div className="shrink-0 border-t border-black/6 bg-white px-3 py-2.5 sm:px-3.5">
        <p className="text-[10px] font-extrabold leading-snug text-orange sm:text-[11px]">
          Freya spots buyers and builds your pipeline
        </p>
        <p className="mt-1 text-[10px] leading-snug text-muted sm:text-[11px]">
          <span className="mr-1 rounded bg-orange/15 px-1 py-px text-[9px] font-bold text-orange">Freya</span>
          Finds leads, creates deals & writes outreach
          <span className="mx-1 text-muted/40">·</span>
          <span className="mr-1 rounded bg-black/8 px-1 py-px text-[9px] font-bold text-ink">You</span>
          Approve and close the sale
        </p>
      </div>
    </div>
  );
}

export function ProductTabArt({ id }: { id: "finance" | "posts" | "messages" | "sales" }) {
  switch (id) {
    case "finance":
      return <MoneyScene />;
    case "posts":
      return <PostsScene />;
    case "messages":
      return <MessagesScene />;
    case "sales":
      return <CustomersScene />;
  }
}
