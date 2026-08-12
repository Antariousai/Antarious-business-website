const tabs = [
  { label: "This week", icon: "📅", badge: null },
  { label: "To collect", icon: "📄", badge: "3", badgeColor: "bg-red-500" },
  { label: "To pay", icon: "💳", badge: "3", badgeColor: "bg-orange" },
  { label: "Bank", icon: "🏦", badge: "4", badgeColor: "bg-cyan-bright" },
  { label: "Contacts", icon: "👥", badge: null },
  { label: "Reports", icon: "📊", badge: null, active: true },
  { label: "Freya", icon: "✨", badge: null },
];

const categories = [
  { label: "Ingredients", amount: 1008 },
  { label: "Utilities", amount: 380 },
  { label: "Marketing", amount: 271 },
  { label: "Packaging", amount: 210 },
  { label: "Equipment", amount: 129 },
  { label: "Software", amount: 83 },
  { label: "Delivery", amount: 45 },
];

const maxSpend = categories[0].amount;

export function MoneyDashboardMock() {
  return (
    <div className="card-shadow overflow-hidden rounded-2xl border-2 border-white/20 bg-white sm:rounded-3xl">
      {/* Header */}
      <div className="border-b border-black/5 px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-serif text-2xl font-bold text-ink sm:text-3xl">Money</h3>
              <span className="rounded-full bg-green/15 px-2.5 py-0.5 text-[10px] font-bold text-green sm:text-xs">
                Freya helps
              </span>
            </div>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              To collect, this week, and Freya draft bills — keep it tidy.
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 rounded-lg border border-black/8 px-2.5 py-1.5 text-[10px] font-semibold text-muted sm:text-xs"
          >
            ↺ Reset demo
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-4 flex gap-1 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab) => (
            <span
              key={tab.label}
              className={`relative flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs ${
                tab.active
                  ? "bg-gradient-to-r from-violet-500 to-cyan-bright text-white shadow-sm"
                  : "text-muted hover:bg-black/[0.03]"
              }`}
            >
              <span aria-hidden>{tab.icon}</span>
              {tab.label}
              {tab.badge && (
                <span
                  className={`ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white ${tab.badgeColor}`}
                >
                  {tab.badge}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* P&L content */}
      <div className="px-4 py-4 sm:px-5 sm:py-5">
        <h4 className="text-base font-bold text-ink sm:text-lg">Profit &amp; loss — July</h4>
        <p className="mt-0.5 text-xs text-muted sm:text-sm">
          Simple snapshot of money in, money out, and what&apos;s left.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl bg-gradient-to-br from-green-hot to-green p-3 text-white sm:p-4">
            <p className="text-[9px] font-bold uppercase tracking-wide opacity-90 sm:text-[10px]">Income</p>
            <p className="mt-1 text-lg font-extrabold sm:text-2xl">$5,955</p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-pink to-pink-hot p-3 text-white sm:p-4">
            <p className="text-[9px] font-bold uppercase tracking-wide opacity-90 sm:text-[10px]">Expenses</p>
            <p className="mt-1 text-lg font-extrabold sm:text-2xl">$2,858</p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-violet-500 to-cyan-bright p-3 text-white sm:p-4">
            <p className="text-[9px] font-bold uppercase tracking-wide opacity-90 sm:text-[10px]">Net</p>
            <p className="mt-1 text-lg font-extrabold sm:text-2xl">$3,097</p>
          </div>
        </div>

        <div className="mt-5 sm:mt-6">
          <p className="text-sm font-bold text-ink">Spending by category</p>
          <div className="mt-3 space-y-2.5">
            {categories.map((cat) => {
              const pct = Math.round((cat.amount / maxSpend) * 100);
              return (
                <div key={cat.label} className="flex items-center gap-3">
                  <span className="w-20 shrink-0 text-xs font-medium text-ink sm:w-24 sm:text-sm">
                    {cat.label}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="h-3 overflow-hidden rounded-full bg-black/5 sm:h-3.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 via-pink to-cyan-bright"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <span className="w-12 shrink-0 text-right text-xs font-bold text-ink sm:text-sm">
                    ${cat.amount.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
