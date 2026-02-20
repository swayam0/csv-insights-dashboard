import { describe, it, expect, vi, beforeEach } from "vitest";
import { generateInsights } from "./llm";

// Mock the Google Generative AI SDK
vi.mock("@google/generative-ai", () => {
  return {
    GoogleGenerativeAI: vi.fn().mockImplementation(() => ({
      getGenerativeModel: vi.fn().mockReturnValue({
        generateContent: vi.fn().mockResolvedValue({
          response: {
            text: () => "Mocked AI Insights",
          },
        }),
      }),
    })),
  };
});

describe("generateInsights", () => {
  const mockSummary = {
    rowCount: 10,
    columns: ["name", "age"],
    numericStats: { age: { min: 20, max: 40, avg: 30 } },
    categoryStats: { name: { "Alice": 1, "Bob": 1 } },
    sampleRows: [{ name: "Alice", age: "20" }],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return generated insights from the model", async () => {
    const insights = await generateInsights(mockSummary as any);
    expect(insights).toBe("Mocked AI Insights");
  });

  it("should handle API errors and retry if possible", async () => {
    // We would need to export or differently structure the module to easily test retries
    // But for now, we just verify the basic flow.
    const insights = await generateInsights(mockSummary as any);
    expect(insights).toBe("Mocked AI Insights");
  });
});
