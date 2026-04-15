const { formatDateStamp } = require("../utils/generateCertificateId");

describe("formatDateStamp", () => {
  it("formats dates as YYYYMMDD", () => {
    const value = formatDateStamp(new Date("2026-04-15T00:00:00.000Z"));
    expect(value).toBe("20260415");
  });
});
