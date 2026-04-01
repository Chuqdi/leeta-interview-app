import { formatPrice, timeAgo } from "@/src/config";

describe("formatPrice", () => {
  it("formats a whole number with NGN currency by default", () => {
    expect(formatPrice(1200)).toBe("₦1,200.00");
  });

  it("formats a decimal number correctly", () => {
    expect(formatPrice(99.9)).toBe("₦99.90");
  });

  it("formats with USD when specified", () => {
    expect(formatPrice(5000, "USD")).toBe("US$5,000.00");
  });

  it("formats with GBP when specified", () => {
    expect(formatPrice(5000, "GBP")).toBe("£5,000.00");
  });

  it("formats zero correctly", () => {
    expect(formatPrice(0)).toBe("₦0.00");
  });

  it("formats large numbers with thousand separators", () => {
    expect(formatPrice(1000000)).toBe("₦1,000,000.00");
  });
});

describe("timeAgo", () => {
  const RealDate = Date;

  beforeEach(() => {
    // freeze time at 2026-03-31T10:00:00Z
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-03-31T10:00:00Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("returns 'just now' for very recent dates", () => {
    expect(timeAgo("2026-03-31T09:59:55Z")).toBe("just now");
  });

  it("returns minutes ago", () => {
    expect(timeAgo("2026-03-31T09:58:00Z")).toBe("2 mins ago");
  });

  it("returns 1 min ago (singular)", () => {
    expect(timeAgo("2026-03-31T09:59:00Z")).toBe("1 min ago");
  });

  it("returns hours ago", () => {
    expect(timeAgo("2026-03-31T08:00:00Z")).toBe("2 hours ago");
  });

  it("returns days ago", () => {
    expect(timeAgo("2026-03-30T10:00:00Z")).toBe("1 day ago");
  });

  it("returns months ago", () => {
    expect(timeAgo("2026-01-01T10:00:00Z")).toBe("2 months ago");
  });

  it("returns years ago", () => {
    expect(timeAgo("2024-03-31T10:00:00Z")).toBe("2 years ago");
  });

  it("returns 'Invalid date' for a bad string", () => {
    expect(timeAgo("not-a-date")).toBe("Invalid date");
  });
});
