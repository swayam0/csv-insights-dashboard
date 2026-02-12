# AI Development Notes

### 🤖 What was AI used for?

- **Project Scaffolding**: Generated the baseline Next.js structure and Tailwind CSS configuration.
- **Component Logic**: Assisting in the creation of complex UI components like the `CSVUploader` and the `ChartView` (Recharts integration).
- **Refactoring**: Suggested and implemented the transition from `any` to shared interfaces in `types/index.ts` for full type safety.
- **Problem Solving**: Helped debug the environment variable propagation and the switch to `gemini-2.0-flash` for better model availability.

### ✅ What was checked/written manually?

- **System Architecture**: The specific 3-tier status check (Backend, DB, LLM) was custom-designed.
- **CSV Sanitization**: Manual validation of numeric vs. categorical columns in `csvUtils.ts`.
- **UI Logic**: All step-based navigation and glassmorphism styling in `Home.tsx` was manually reviewed and adjusted for flair.
- **Environment Setup**: The `.env.local` propagation and `next.config.ts` requirements were manually verified.

### 🧠 LLM and Provider Choice

- **LLM**: Gemini 2.0 Flash
- **Provider**: Google AI Studio (Google Generative AI SDK)
- **Why**: Gemini 2.0 Flash was chosen for several reasons:
  1. **Speed**: It offers significantly lower latency compared to Pro models, making the UX feel "instant".
  2. **Cost**: It resides comfortably within the free tier quota for development.
  3. **Accuracy**: Its benchmark performance on structured data analysis (CSV summaries) is highly reliable for this dashboard's requirements.
