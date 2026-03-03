import {
  getSentimentColor,
  getSentimentBg,
  formatVotes,
} from "@/lib/utils";

describe("getSentimentColor", () => {
  it("returns green for positive", () => {
    expect(getSentimentColor("positive")).toBe("text-emerald-400");
  });

  it("returns amber for mixed", () => {
    expect(getSentimentColor("mixed")).toBe("text-amber-400");
  });

  it("returns rose for negative", () => {
    expect(getSentimentColor("negative")).toBe("text-rose-400");
  });
});

describe("getSentimentBg", () => {
  it("includes emerald classes for positive", () => {
    expect(getSentimentBg("positive")).toContain("emerald");
  });

  it("includes amber classes for mixed", () => {
    expect(getSentimentBg("mixed")).toContain("amber");
  });

  it("includes rose classes for negative", () => {
    expect(getSentimentBg("negative")).toContain("rose");
  });
});

describe("formatVotes", () => {
  it("formats millions with M suffix", () => {
    expect(formatVotes("1,900,000")).toBe("1.9M");
  });

  it("formats thousands with K suffix", () => {
    expect(formatVotes("250,000")).toBe("250K");
  });

  it("returns original string for N/A", () => {
    expect(formatVotes("N/A")).toBe("N/A");
  });
});