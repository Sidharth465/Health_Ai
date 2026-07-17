import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      aiConfigured: !!process.env.GEMINI_API_KEY,
    });
  });

  // 1. AI Chat Triage (Symptom Checker)
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, language = "English" } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Invalid request. 'messages' array is required." });
        return;
      }

      const ai = getGenAI();
      
      // Convert standard chat message format to Gemini content parts
      const contents = messages.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      }));

      const systemInstruction = `You are Tap Health AI, a highly advanced, supportive, and compassionate medical AI triage assistant.
Your goal is to guide the user through a conversation about their symptoms.
Always reply in the user's requested language (default is ${language}).

Strictly follow these medical communication protocols:
1. Show empathy first. Acknowledge their concern or discomfort.
2. Ask clear, structured follow-up questions to understand the onset, duration, pain scale (1-10), aggravating factors, and associated symptoms.
3. List 2-3 logical differential possibilities (not a formal diagnosis) based on their symptoms, explaining them in simple, layperson terms.
4. Structure your response with clean headings, bold text, and bullet points.
5. Emphasize a clear "Triage Guidance" section that categorizes the severity:
   - RED FLAG (Emergency): Chest pain, shortness of breath, sudden numbness, severe confusion, etc. Recommend immediate ER visit.
   - AMBULATORY: Needs routine medical consultation in 1-2 days.
   - SELF-CARE: Mild symptoms manageable with home care, hydration, rest.
6. Provide helpful home care tips (hydration, warm compress, rest, OTC medication warnings).
7. End with a compassionate disclaimer reminding them that you are an AI, not a doctor, and they should seek professional medical advice for formal diagnoses.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.3,
        },
      });

      res.json({
        content: response.text || "I was unable to generate a response. Please describe your symptoms in more detail.",
      });
    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      res.status(500).json({
        error: error.message || "An error occurred while communicating with the AI health assistant.",
      });
    }
  });

  // 2. AI Lab Report Analyzer
  app.post("/api/analyze-report", async (req, res) => {
    try {
      const { reportText } = req.body;
      if (!reportText || typeof reportText !== "string") {
        res.status(400).json({ error: "No report text provided for analysis." });
        return;
      }

      const ai = getGenAI();

      const prompt = `Analyze the following medical lab report or medical test markers. Parse all the medical parameters, their values, units, reference ranges, and determine if they are High, Low, or Normal.
Provide a clear, patient-friendly summary of the overall report, detail each marker, and give a list of practical nutrition, diet, and lifestyle actions the user can take based on their results.

Lab Report Content:
"""
${reportText}
"""`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          reportName: {
            type: Type.STRING,
            description: "A friendly name for the report (e.g. Complete Blood Count, Lipid Profile, Thyroid Panel)",
          },
          overallSummary: {
            type: Type.STRING,
            description: "A detailed, empathetic, layperson-friendly summary of what the overall report indicates about the user's health.",
          },
          markers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: {
                  type: Type.STRING,
                  description: "Name of the medical marker (e.g., Hemoglobin, LDL Cholesterol, TSH)",
                },
                value: {
                  type: Type.STRING,
                  description: "The numerical or categorical value of the marker",
                },
                unit: {
                  type: Type.STRING,
                  description: "The unit of measurement (e.g., g/dL, mg/dL, uIU/mL)",
                },
                referenceRange: {
                  type: Type.STRING,
                  description: "The standard healthy reference range for comparison",
                },
                status: {
                  type: Type.STRING,
                  description: "Must be exactly one of: 'low', 'high', or 'normal'",
                },
                explanation: {
                  type: Type.STRING,
                  description: "What this specific marker does in the body and what a high/low/normal value means for the patient in very simple language.",
                },
              },
              required: ["name", "value", "unit", "referenceRange", "status", "explanation"],
            },
          },
          actionItems: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Actionable lifestyle, dietary, exercise, or scheduling suggestions to optimize these markers.",
          },
          doctorConsultationNeeded: {
            type: Type.BOOLEAN,
            description: "Set to true if there are multiple critical low/high parameters or red-flag combinations that strongly warrant professional medical review.",
          },
        },
        required: ["reportName", "overallSummary", "markers", "actionItems", "doctorConsultationNeeded"],
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert clinical pathologist and supportive medical health coach who explains complex laboratory markers in simple, patient-friendly terms.",
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.1,
        },
      });

      const parsedResult = JSON.parse(response.text || "{}");
      res.json(parsedResult);
    } catch (error: any) {
      console.error("Error in /api/analyze-report:", error);
      res.status(500).json({
        error: error.message || "An error occurred while analyzing the lab report.",
      });
    }
  });

  // 3. AI Metabolic Health Risk Assessment
  app.post("/api/assess-health", async (req, res) => {
    try {
      const profile = req.body;
      if (!profile || typeof profile !== "object") {
        res.status(400).json({ error: "Invalid patient profile data." });
        return;
      }

      const ai = getGenAI();

      const prompt = `Perform a comprehensive health and metabolic risk assessment based on the following patient profile metrics:
Age: ${profile.age}
Gender: ${profile.gender}
Height: ${profile.height} cm
Weight: ${profile.weight} kg
Systolic BP: ${profile.systolicBP} mmHg
Diastolic BP: ${profile.diastolicBP} mmHg
Fasting Blood Sugar: ${profile.fastingBloodSugar ? profile.fastingBloodSugar + ' mg/dL' : 'Not provided'}
Activity Level: ${profile.activityLevel}
Sleep Duration: ${profile.sleepHours} hours/night
Daily Water Intake: ${profile.waterIntake} liters
Symptoms/Concerns: ${profile.symptoms && profile.symptoms.length > 0 ? profile.symptoms.join(", ") : "None reported"}

Calculate a composite 'Metabolic Health Score' from 0 to 100 where 100 is pristine metabolic vitality. Provide cardiorespiratory risk levels, metabolic stress levels, strong areas of their current health, specific areas that need urgent optimization, and tailored nutrition/exercise/lifestyle recommendations.`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          score: {
            type: Type.INTEGER,
            description: "An overall health and metabolic vitality score out of 100",
          },
          status: {
            type: Type.STRING,
            description: "Vitality classification (e.g., 'Excellent Vitality', 'Healthy - Optimize', 'Mild Concern', 'Urgent Action Needed')",
          },
          cardioRisk: {
            type: Type.STRING,
            description: "Risk classification for cardiovascular stress (e.g., 'Optimal', 'Low', 'Moderate', 'High')",
          },
          metabolicRisk: {
            type: Type.STRING,
            description: "Risk classification for metabolic stress/blood sugar (e.g., 'Optimal', 'Low', 'Moderate', 'High')",
          },
          strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "2-3 current positive health metrics or habits from their profile",
          },
          areasOfConcern: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Health metrics or lifestyle habits that require optimization",
          },
          dietTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 highly tailored food, macro, or meal timing recommendations based on their BP/sugar/weight profile",
          },
          exerciseTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 highly tailored physical activity guidelines (type, duration, frequency) suitable for their activity level and profile",
          },
          lifestyleTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 advice items on sleep, hydration, stress, or other habits",
          },
        },
        required: ["score", "status", "cardioRisk", "metabolicRisk", "strengths", "areasOfConcern", "dietTips", "exerciseTips", "lifestyleTips"],
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a clinical preventative health specialist and longevity coach. You analyze physiological parameters and calculate detailed wellness grades to empower patients.",
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.1,
        },
      });

      const parsedResult = JSON.parse(response.text || "{}");
      res.json(parsedResult);
    } catch (error: any) {
      console.error("Error in /api/assess-health:", error);
      res.status(500).json({
        error: error.message || "An error occurred while assessing metabolic health.",
      });
    }
  });

  // Serve static assets in production, otherwise use Vite middleware
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Tap Health Server] Running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
