import { describe, it, expect, vi } from "vitest";
import { POST } from "./route";
import { NextResponse } from "next/server";

// Mock dependencies
vi.mock("@/lib/llm", () => ({
  generateInsights: vi.fn().mockResolvedValue("Mocked AI Insights"),
}));

vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: vi.fn().mockReturnValue({
      insert: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ data: { id: "test-id" }, error: null }),
        }),
      }),
    }),
  },
}));

vi.mock("@/lib/logger", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

describe("API Generate Route", () => {
  it("should return 400 if validation fails", async () => {
    const req = new Request("http://localhost/api/generate", {
      method: "POST",
      body: JSON.stringify({ fileName: "" }), // Missing datasetSummary
    });

    const response = await POST(req);
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Invalid request data");
  });

  it("should return insights on success", async () => {
    const req = new Request("http://localhost/api/generate", {
      method: "POST",
      body: JSON.stringify({
        fileName: "test.csv",
        datasetSummary: {
          rowCount: 1,
          columns: ["a"],
          numericStats: {},
          categoryStats: {},
          sampleRows: [],
        },
      }),
    });

    const response = await POST(req);
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.insights).toBe("Mocked AI Insights");
  });
});
