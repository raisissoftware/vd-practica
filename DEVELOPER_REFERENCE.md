# AI System - Developer Quick Reference

## Key Files

### Core AI Logic
| File | Purpose | Status |
|------|---------|--------|
| `src/lib/aiService.ts` | Main AI analysis engine with multi-provider support | ✅ NEW |
| `src/pages/api/submit-quiz.ts` | API handler for questionnaire submission | ✅ UPDATED |

### User Interface
| File | Purpose | Status |
|------|---------|--------|
| `src/pages/dashboard/chestionar.astro` | Questionnaire form | ✅ UPDATED |
| `src/pages/dashboard/rezultate.astro` | Results display with AI insights | ✅ NEW |

### Configuration
| File | Purpose | Status |
|------|---------|--------|
| `.env` | Local API keys (PRIVATE - never commit) | ℹ️ Use .env.example |
| `.env.example` | Configuration template | ✅ NEW |
| `AI_SERVICE_CONFIG.md` | Detailed setup guide | ✅ NEW |
| `IMPLEMENTATION_SUMMARY.md` | Overview and changes | ✅ NEW |

## AI Providers Comparison

```
OpenAI GPT-4 Turbo
├─ Quality: ⭐⭐⭐⭐⭐
├─ Speed: ⭐⭐⭐⭐
├─ Cost: $0.03-0.06/request
└─ Setup: API key from platform.openai.com

Google Gemini
├─ Quality: ⭐⭐⭐⭐
├─ Speed: ⭐⭐⭐⭐⭐
├─ Cost: Free (900/day) or $0.075/1M tokens
└─ Setup: API key from aistudio.google.com

Anthropic Claude
├─ Quality: ⭐⭐⭐⭐⭐
├─ Speed: ⭐⭐⭐
├─ Cost: $3-15 per 1M tokens
└─ Setup: API key from console.anthropic.com
```

## Configuration Options

### Activate OpenAI
```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-proj-xxxxx
```

### Activate Gemini
```env
AI_PROVIDER=gemini
GEMINI_API_KEY=AIza-xxxxx
```

### Activate Anthropic
```env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

## API Endpoints

### Submit Questionnaire
```
POST /api/submit-quiz
Content-Type: application/json

{
  "questionnaireId": "uuid",
  "answers": [
    { "questionId": "id1", "value": "Scor 4" },
    { "questionId": "id2", "value": "Scor 3" }
  ]
}

Response:
{
  "success": true,
  "overallScore": 3.2,
  "level": "Maturitate Definită",
  "aiAnalysis": { ... }
}
```

### Add Question (Admin)
```
POST /api/add-question
Content-Type: application/json

{
  "questionnaireId": "uuid",
  "text": "Question text",
  "options": ["Scor 1", "Scor 2", "Scor 3", "Scor 4", "Scor 5"]
}
```

## Database Schema

### QuizResult (Stores AI Analysis)
```prisma
model QuizResult {
  id              String        // UUID identifier
  questionnaireId String        // Parent questionnaire
  score           Float         // 1-5 maturity score
  level           String        // "Inițială", "Definită", "Optimizată"
  aiData          String        // JSON: { governanceScore, aiRecommendations, ... }
  createdAt       DateTime      // Timestamp
}
```

### Access Results
```typescript
// Get latest result
const result = await prisma.quizResult.findUnique({ where: { id } });
const ai = JSON.parse(result.aiData);
console.log(ai.governanceScore); // 1-5
console.log(ai.aiRecommendations); // Text analysis
```

## AI Analysis Structure

```json
{
  "governanceScore": 4,
  "workforcePlanningScore": 2,
  "recruitmentScore": 3,
  "customQuestionsScore": null,
  "aiRecommendations": "Strategic text...",
  "dimensionAnalysis": {
    "governance": "Detailed insights...",
    "workforcePlanning": "Analysis...",
    "recruitment": "Assessment...",
    "custom": null
  }
}
```

## Environment Setup

```bash
# 1. Copy template
cp .env.example .env

# 2. Add your API key
nano .env  # or your editor

# 3. Test
npm run dev

# 4. Visit questionnaire page
open http://localhost:3000/dashboard/chestionar.astro
```

## Common Tasks

### Debug AI Response
```typescript
// In submit-quiz.ts
console.log('AI Analysis:', aiAnalysis);
```

### Check API Health
```bash
curl -X POST http://localhost:3000/api/submit-quiz \
  -H "Content-Type: application/json" \
  -d '{"questionnaireId":"test","answers":[{"questionId":"q1","value":"Scor 3"}]}'
```

### View Database
```bash
# SQLite
sqlite3 dev.db
> SELECT * FROM QuizResult;
> SELECT aiData FROM QuizResult LIMIT 1;
```

### Monitor Costs
- **OpenAI**: platform.openai.com/usage
- **Gemini**: aistudio.google.com
- **Anthropic**: console.anthropic.com/usage

## Testing Checklist

- [ ] `.env` configured with API key
- [ ] AI provider account created and key valid
- [ ] Dev server running: `npm run dev`
- [ ] Questionnaire page loads: `/dashboard/chestionar.astro`
- [ ] Can complete form without errors
- [ ] Submit button works
- [ ] Gets redirected to `/dashboard/rezultate`
- [ ] Results page shows scores
- [ ] AI recommendations display
- [ ] Database has QuizResult entry with aiData

## Performance Tips

1. **Cache responses** for identical questionnaires
2. **Batch requests** if processing multiple submissions
3. **Monitor token usage** to manage costs
4. **Use Gemini** for high volume, cheap tier
5. **Use OpenAI** for production quality
6. **Implement rate limiting** on API endpoint

## Fallback Behavior

If AI service fails:
1. ❌ Can't reach API → Use statistical analysis
2. ❌ Invalid API key → Use statistical analysis
3. ❌ Rate limited → Queue request or use statistical
4. ✅ Always returns valid analysis JSON

Statistical analysis uses:
- Answer distributions
- Score patterns
- Question count
- Random variance for realism

## Version Info

- **Implementation Date**: 2026-06-11
- **AI Module**: v1.0
- **Providers**: OpenAI, Gemini, Anthropic
- **Fallback**: Statistical analysis
- **Database**: SQLite (dev), supports PostgreSQL production

## Quick Links

- 📖 Detailed Config: `AI_SERVICE_CONFIG.md`
- 📝 Full Summary: `IMPLEMENTATION_SUMMARY.md`
- 🔑 API Template: `.env.example`
- 💾 Schema: `prisma/schema.prisma`
- 🎨 Results UI: `src/pages/dashboard/rezultate.astro`

---

**Ready to analyze with AI!** 🚀
