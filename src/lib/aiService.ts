// src/lib/aiService.ts
import 'dotenv/config';

export async function analyzeQuestionnaireWithAI(answersContext: any[]) {
  // Try to use Gemini if key exists
  if (process.env.GEMINI_API_KEY) {
    try {
      const prompt = `
      Ești un Consultant Senior în HR cu 20 de ani experiență.
      Analizează următoarele răspunsuri de audit. Fiecare obiect conține textul întrebării, modulul din care face parte și scorul (1 slab, 5 excelent):
      ${JSON.stringify(answersContext)}

      Generează un răspuns strict în format JSON cu următoarea structură:
      {
        "concluzie": "Un rezumat executiv detaliat bazat EXCLUSIV pe temele discutate în întrebările de mai sus (minim 100 cuvinte).",
        "sfat": "O recomandare strategică principală, legată de modulele cu cele mai mici scoruri (minim 50 cuvinte).",
        "roadmap": [
          { "initiativa": "Nume inițiativă specifică 1", "prioritate": "Ridicat/Mediu/Scăzut", "impact": "Major/Mediu/Scăzut" },
          { "initiativa": "Nume inițiativă specifică 2", "prioritate": "Ridicat/Mediu/Scăzut", "impact": "Major/Mediu/Scăzut" }
        ],
        "radarDimensions": [
          { "nume": "Sintetizează întrebările într-o categorie cheie scurtă (ex: Evaluare Risc, Retenție)", "scor": 3.5 }
        ]
      }
      Notă: Generează exact atâtea \`radarDimensions\` câte teme unice reies din întrebări (între 3 și 8 dimensiuni). Scorul trebuie să reflecte media scorurilor pentru întrebările aferente temei.
      `;
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });
      const data = await response.json();
      if (data.candidates && data.candidates[0]) {
        return JSON.parse(data.candidates[0].content.parts[0].text);
      }
    } catch (e) {
      console.error("Gemini AI API Error, falling back to dynamic mock:", e);
    }
  }

  // Smart Fallback (No API key)
  const modulesSet = new Set(answersContext.map(a => a.module));
  const modulesList = Array.from(modulesSet).join(', ');

  const lowScoring = answersContext.filter(a => a.score <= 3);
  const highScoring = answersContext.filter(a => a.score >= 4);

  let concluzie = `Analiza organizației tale a fost realizată cu succes pe baza modulelor parcurse: ${modulesList}. `;
  if (lowScoring.length > 0) {
    concluzie += `Am observat unele provocări majore la întrebări precum "${lowScoring[0].questionText}". Este necesară o regândire a abordărilor în aria de ${lowScoring[0].module}. `;
  }
  if (highScoring.length > 0) {
    concluzie += `Pe de altă parte, practicile legate de "${highScoring[0].questionText}" arată o maturitate solidă. `;
  }
  concluzie += `Implementarea tehnologiilor digitale trebuie direcționată către punctele vulnerabile identificate.`;

  let sfat = "Acționează imediat asupra ariilor unde scorul a fost sub așteptări. ";
  if (lowScoring.length > 0) {
     sfat += `Recomandarea principală este să adresezi urgent vulnerabilitatea din modulul ${lowScoring[0].module}, stabilind procese clare pentru problema: "${lowScoring[0].questionText}".`;
  } else {
     sfat += `Se pare că organizația excelează în ariile evaluate, menține acest standard și optimizează continuu!`;
  }

  const roadmap = [];
  if (lowScoring.length > 0) {
    roadmap.push({ initiativa: `Optimizare ${lowScoring[0].module}`, prioritate: "Ridicat", impact: "Major" });
  }
  if (highScoring.length > 0) {
    roadmap.push({ initiativa: `Scalare bune practici în ${highScoring[0].module}`, prioritate: "Scăzut", impact: "Mediu" });
  }
  if (answersContext.some(a => a.module === 'Întrebări Personalizate')) {
    roadmap.push({ initiativa: "Analiza aprofundată a feedback-ului intern (Custom)", prioritate: "Mediu", impact: "Major" });
  }
  if (roadmap.length === 0) {
    roadmap.push({ initiativa: "Audit HR extins", prioritate: "Mediu", impact: "Major" });
  }

  // Generate fallback radar dimensions representing the questions
  const radarDimensions = answersContext.map(a => {
    // Scurtează textul întrebării pentru a încăpea pe radar, maxim 3-4 cuvinte
    const shortName = a.questionText.split(' ').slice(0, 4).join(' ') + (a.questionText.split(' ').length > 4 ? '...' : '');
    return {
      nume: shortName,
      scor: a.score
    };
  }).slice(0, 8); // Păstrăm maxim 8 dimensiuni ca să nu aglomerăm graficul

  return {
    concluzie,
    sfat,
    roadmap,
    radarDimensions
  };
}