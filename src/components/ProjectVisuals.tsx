import { useState } from 'react';

interface ProjectVisualProps {
  type: 'ecommerce' | 'churn' | 'funnel';
}

const ecommerceKpis = [
  { id: 'revenue', label: 'Revenue', focus: 'Regional & channel revenue trend' },
  { id: 'profit', label: 'Profit', focus: 'Margin across product categories' },
  { id: 'orders', label: 'Orders', focus: 'Order volume across channels' },
  { id: 'aov', label: 'AOV', focus: 'Average order value tracking' },
  { id: 'returns', label: 'Return Rate', focus: 'Product quality & return signals' },
  { id: 'cancel', label: 'Cancellation', focus: 'Order cancellation monitoring' },
];

const churnModels = [
  {
    id: 'xgb',
    name: 'XGBoost',
    drivers: [
      { label: 'Order Frequency', width: 'w-[88%]' },
      { label: 'Spending', width: 'w-[74%]' },
      { label: 'Engagement', width: 'w-[66%]' },
    ],
  },
  {
    id: 'rf',
    name: 'Random Forest',
    drivers: [
      { label: 'Order Frequency', width: 'w-[82%]' },
      { label: 'Spending', width: 'w-[79%]' },
      { label: 'Engagement', width: 'w-[61%]' },
    ],
  },
  {
    id: 'lr',
    name: 'Logistic Regression',
    drivers: [
      { label: 'Order Frequency', width: 'w-[76%]' },
      { label: 'Engagement', width: 'w-[68%]' },
      { label: 'Spending', width: 'w-[62%]' },
    ],
  },
];

const funnelStages = [
  { id: 'visits', label: 'Website Visits', width: 'w-full', kpi: 'Top-of-funnel traffic' },
  { id: 'cart', label: 'Cart Additions', width: 'w-[76%]', kpi: 'Cart Abandonment Rate' },
  { id: 'checkout', label: 'Checkouts', width: 'w-[54%]', kpi: 'Customer Acquisition Cost' },
  { id: 'purchase', label: 'Purchases', width: 'w-[38%]', kpi: 'Conversion Rate & ROI' },
];

export function ProjectVisuals({ type }: ProjectVisualProps) {
  const [activeKpi, setActiveKpi] = useState(ecommerceKpis[0].id);
  const [activeModel, setActiveModel] = useState(churnModels[0].id);
  const [activeStage, setActiveStage] = useState(funnelStages[3].id);

  if (type === 'ecommerce') {
    const current = ecommerceKpis.find((k) => k.id === activeKpi) ?? ecommerceKpis[0];
    return (
      <div className="rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 p-3.5 dark:border-[#3A1959] dark:bg-[#10071A]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
            Interactive KPI Preview
          </span>
          <span className="font-mono text-[10px] text-[#9333EA] dark:text-[#E879F9]">
            DAX · Power BI
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {ecommerceKpis.map((kpi) => {
            const selected = kpi.id === current.id;
            return (
              <button
                key={kpi.id}
                type="button"
                onClick={() => setActiveKpi(kpi.id)}
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-all ${
                  selected
                    ? 'uv-glow-sm bg-gradient-to-r from-[#7C1DF2] to-[#C026D3] text-white dark:from-[#8B1CF6] dark:to-[#D946EF]'
                    : 'bg-white text-[#573B70] hover:text-[#7C1DF2] dark:bg-[#170B24] dark:text-[#CFB8E8] dark:hover:text-[#E879F9]'
                }`}
              >
                {kpi.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-lg border border-[#DFCCF5] bg-white p-2.5 dark:border-[#3A1959] dark:bg-[#170B24]">
          <svg
            viewBox="0 0 240 62"
            className="h-14 w-full"
            role="img"
            aria-label="Conceptual Power BI KPI chart preview"
          >
            {[24, 38, 30, 46, 40, 52, 44].map((height, idx) => {
              const highlight =
                (current.id === 'revenue' && idx === 5) ||
                (current.id === 'profit' && idx === 3) ||
                (current.id === 'orders' && idx === 6) ||
                (current.id === 'aov' && idx === 4) ||
                (current.id === 'returns' && idx === 1) ||
                (current.id === 'cancel' && idx === 0);
              return (
                <rect
                  key={idx}
                  x={10 + idx * 32}
                  y={58 - height}
                  width="20"
                  height={height}
                  rx="3"
                  className={
                    highlight
                      ? 'fill-[#9D17FF] drop-shadow-[0_0_6px_rgba(157,23,255,0.55)] dark:fill-[#E879F9] dark:drop-shadow-[0_0_8px_rgba(232,121,249,0.65)]'
                      : 'fill-[#C084FC]/45 dark:fill-[#8B1CF6]/35'
                  }
                />
              );
            })}
          </svg>
          <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#573B70] dark:text-[#CFB8E8]">
            <span>{current.label}</span>
            <span className="truncate">{current.focus}</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'churn') {
    const model = churnModels.find((m) => m.id === activeModel) ?? churnModels[0];
    return (
      <div className="rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 p-3.5 dark:border-[#3A1959] dark:bg-[#10071A]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
            Churn Driver Preview
          </span>
          <span className="font-mono text-[10px] text-[#9333EA] dark:text-[#E879F9]">
            Feature Importance
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {churnModels.map((item) => {
            const selected = item.id === model.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveModel(item.id)}
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-all ${
                  selected
                    ? 'uv-glow-sm bg-gradient-to-r from-[#7C1DF2] to-[#C026D3] text-white dark:from-[#8B1CF6] dark:to-[#D946EF]'
                    : 'bg-white text-[#573B70] hover:text-[#7C1DF2] dark:bg-[#170B24] dark:text-[#CFB8E8] dark:hover:text-[#E879F9]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="mt-3 space-y-2 rounded-lg border border-[#DFCCF5] bg-white p-2.5 dark:border-[#3A1959] dark:bg-[#170B24]">
          {model.drivers.map((driver) => (
            <div key={driver.label}>
              <div className="flex justify-between font-mono text-[10px] text-[#573B70] dark:text-[#CFB8E8]">
                <span>{driver.label}</span>
                <span>Relative Signal</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#DFCCF5] dark:bg-[#3A1959]/70">
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-[#7C1DF2] to-[#D946EF] shadow-[0_0_8px_rgba(217,70,239,0.5)] transition-all duration-300 dark:from-[#A855F7] dark:to-[#F0ABFC] ${driver.width}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const stage = funnelStages.find((s) => s.id === activeStage) ?? funnelStages[3];
  return (
    <div className="rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 p-3.5 dark:border-[#3A1959] dark:bg-[#10071A]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-medium tracking-wider text-[#573B70] uppercase dark:text-[#CFB8E8]">
          Journey Funnel Preview
        </span>
        <span className="font-mono text-[10px] text-[#9333EA] dark:text-[#E879F9]">
          Power BI · ROI
        </span>
      </div>

      <div className="mt-2.5 space-y-1.5 rounded-lg border border-[#DFCCF5] bg-white p-2.5 dark:border-[#3A1959] dark:bg-[#170B24]">
        {funnelStages.map((item) => {
          const selected = item.id === stage.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveStage(item.id)}
              className="flex w-full items-center gap-2 text-left"
            >
              <div className="w-24 shrink-0 truncate font-mono text-[10px] text-[#573B70] dark:text-[#CFB8E8]">
                {item.label}
              </div>
              <div className="flex-1">
                <div
                  className={`h-3.5 rounded-sm transition-all ${item.width} ${
                    selected
                      ? 'uv-glow-sm bg-gradient-to-r from-[#7C1DF2] to-[#D946EF] dark:from-[#A855F7] dark:to-[#F0ABFC]'
                      : 'bg-[#C084FC]/45 hover:bg-[#A855F7]/65 dark:bg-[#8B1CF6]/35 dark:hover:bg-[#A855F7]/55'
                  }`}
                />
              </div>
            </button>
          );
        })}
        <div className="mt-1.5 border-t border-[#DFCCF5] pt-1.5 font-mono text-[10px] text-[#573B70] dark:border-[#3A1959] dark:text-[#CFB8E8]">
          Focus KPI:{' '}
          <span className="font-medium text-[#220D33] dark:text-[#FAF5FF]">{stage.kpi}</span>
        </div>
      </div>
    </div>
  );
}
