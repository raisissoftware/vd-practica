# AI Service Configuration Guide

## Overview

The AI analysis system now integrates with multiple LLM providers to analyze questionnaire responses and generate:

1. **Standard Indicators**: Governance, Workforce Planning, Recruitment scores (1-5 scale)
2. **Advanced Structural Analysis**: Detailed insights per dimension
3. **Complete Interpretation Report**: AI-generated recommendations based on questionnaire results
4. **Data-Driven Modifications**: System adapts analysis based on actual responses

## Supported AI Providers

### 1. OpenAI (GPT-4 Turbo) - Recommended
**Pros**: High quality analysis, consistent output, supports JSON mode  
**Cost**: ~$0.03-0.06 per analysis
max_tokens: 2000
**Setup**:
```bash
1. Go to https://platform.openai.com/api-keys
2. Create new API key
3. Add to .env: OPENAI_API_KEY=sk-...
4. Set AI_PROVIDER=openai
```

### 2. Google Gemini
**Pros**: Free tier available, good performance, structured output support  
**Cost**: Free tier (900 requests/day), then $0.075 per 1M tokens

**Setup**:
```bash
1. Go to https://aistudio.google.com/apikey
2. Create API key for Gemini 2.0 Flash
3. Add to .env: GEMINI_API_KEY=AIza...
4. Set AI_PROVIDER=gemini
```

### 3. Anthropic Claude (Claude 3.5 Sonnet)
**Pros**: Superior reasoning, nuanced analysis, excellent for complex reports  
**Cost**: $3 per 1M input tokens, $15 per 1M output tokens

**Setup**:
```bash
1. Go to https://console.anthropic.com/
2. Create API key
3. Add to .env: ANTHROPIC_API_KEY=sk-ant-...
4. Set AI_PROVIDER=anthropic
```

## Configuration Steps

### Step 1: Create `.env` file
```bash
cp .env.example .env
```

### Step 2: Choose Your AI Provider
Edit `.env` and configure one provider:

```env
# Option A: OpenAI
AI_PROVIDER=openai
OPENAI_API_KEY=your_api_key_here

# Option B: Gemini
AI_PROVIDER=gemini
GEMINI_API_KEY=your_api_key_here

# Option C: Anthropic
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=your_api_key_here
```

### Step 3: Test Configuration
```bash
npm run dev
# Navigate to /dashboard/chestionar.astro
# Complete questionnaire and submit
# Check console for AI analysis results
```

## How It Works

### Data Flow
1. **User completes questionnaire** → answers stored locally
2. **Submit request** → sent to `/api/submit-quiz`
3. **Backend processes** → extracts scores, identifies dimensions
4. **AI Analysis** → sends structured prompt to chosen provider
5. **AI Response** → returns JSON with scores and recommendations
6. **Storage** → results saved to database with full AI analysis
7. **Display** → scores and recommendations shown to user

### AI Analysis Structure
The system returns:
```json
{
  "governanceScore": 4,
  "workforcePlanningScore": 2,
  "recruitmentScore": 3,
  "customQuestionsScore": null,
  "aiRecommendations": "Strategic recommendations based on analysis...",
  "dimensionAnalysis": {
    "governance": "Detailed insights on governance maturity",
    "workforcePlanning": "Insights on workforce planning capability",
    "recruitment": "Insights on recruitment processes",
    "custom": "Analysis of custom questions if any"
  }
}
```

## Key Features

### ✅ Standard Indicators
- Governance Maturity Score
- Workforce Planning Score  
- Recruitment Process Score
- Custom Questions Score (when applicable)

### ✅ Advanced Structural Analysis
- Dimension-by-dimension breakdown
- Trend identification
- Gap analysis
- Comparative insights

### ✅ Complete Interpretation Report
- AI-powered narrative analysis
- Actionable recommendations
- Priority identification
- Strategic insights

### ✅ Data-Driven Modifications
The AI analysis adapts based on:
- Individual answer scores (1-5)
- Distribution patterns across all dimensions
- Custom questions added by admins
- Historical trends (when data available)

## Fallback Mechanism

If AI service fails or is unconfigured:
- System automatically uses **statistical fallback**
- Generates estimates based on answer distributions
- Ensures system never breaks
- Logs errors for debugging

## Cost Optimization

### Recommendations
1. **Start with Google Gemini** (free tier)
2. **Scale to OpenAI** (GPT-4 recommended)
3. **Use Claude** for premium analysis

### Caching Strategy
Consider adding caching for:
- Similar questionnaire patterns
- Repeated user types
- Common analysis scenarios

## Troubleshooting

### Error: "API key not configured"
**Solution**: Check `.env` file and ensure correct key format:
- OpenAI: `sk-...` prefix
- Gemini: `AIza...` prefix
- Anthropic: `sk-ant-...` prefix

### Error: "Invalid API key"
**Solution**: Verify key is active in provider dashboard

### Error: "Rate limit exceeded"
**Solution**: Implement request queuing or upgrade API plan

### AI returns generic responses
**Solution**: 
- Check prompt formatting
- Verify model name (GPT-4 Turbo, Gemini 2.0 Flash, Claude 3.5 Sonnet)
- Test with simpler questionnaire data

## Database Schema

The `QuizResult` model stores:
```prisma
model QuizResult {
  id              String        @id @default(uuid())
  questionnaireId String
  score           Float         // Overall maturity score (1-5)
  level           String        // Maturity level label
  aiData          String        // Full AI analysis JSON
  createdAt       DateTime      @default(now())
  questionnaire   Questionnaire @relation(...)
}
```

Access AI results:
```typescript
const result = await prisma.quizResult.findUnique({ where: { id } });
const aiAnalysis = JSON.parse(result.aiData);
console.log(aiAnalysis.aiRecommendations);
```

## API Response Example

After submitting questionnaire:
```json
{
  "success": true,
  "overallScore": 3.2,
  "level": "Maturitate Definită",
  "aiAnalysis": {
    "governanceScore": 4,
    "workforcePlanningScore": 2,
    "recruitmentScore": 3,
    "customQuestionsScore": null,
    "aiRecommendations": "...",
    "dimensionAnalysis": { ... }
  }
}
```

## Next Steps

1. ✅ Configure `.env` with AI provider
2. ✅ Test questionnaire submission
3. ✅ Monitor API usage and costs
4. ✅ Add dashboard visualization for scores
5. ✅ Implement historical trend tracking
6. ✅ Create PDF export of reports

## Support

For issues or questions:
1. Check API provider documentation
2. Review server logs: `npm run dev` console output
3. Test API keys directly with provider's testing tools
4. Verify network connectivity
