import { describe, expect, it } from "vitest";
import { activityStatus, todayIso } from "./activity";

describe("activityStatus", () => {
  it("treats today and later as upcoming", () => {
    expect(activityStatus("2027-01-10", "2027-01-10")).toBe("upcoming");
    expect(activityStatus("2027-02-01", "2027-01-10")).toBe("upcoming");
    expect(activityStatus("2026-12-31", "2027-01-10")).toBe("past");
  });
  it("formats today as YYYY-MM-DD", () => {
    expect(todayIso(new Date(2027, 0, 5))).toBe("2027-01-05");
  });
});
