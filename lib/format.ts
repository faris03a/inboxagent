// Always format with an explicit locale. Formatting with the runtime
// default renders "2,000" on the server and "2.000" in a Dutch browser,
// which breaks hydration.
const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const usd2 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const fmt = (n: number) => int.format(Math.round(n));
export const usd = (n: number) => usd0.format(Math.round(n));
export const usdCents = (n: number) => usd2.format(n);

export function clock(totalMinutes: number) {
  const m = ((Math.floor(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hm: `${String(h12).padStart(2, "0")}:${mm}`, ampm: h24 < 12 ? "AM" : "PM" };
}
