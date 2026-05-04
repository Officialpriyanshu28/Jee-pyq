import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { initializeApp } from "firebase/app";
import { 
  getFirestore, collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, writeBatch, query as firestoreQuery, where, limit 
} from "firebase/firestore";
import fs from "fs";

dotenv.config();

const configPath = path.join(process.cwd(), "firebase-applet-config.json");
let appFirebase: any = null;
let db: any = null;

if (fs.existsSync(configPath)) {
  const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
  try {
    appFirebase = initializeApp(config);
    db = getFirestore(appFirebase, config.firestoreDatabaseId);
    console.log("Firebase initialized");
  } catch (e) {
    console.error("Firebase initialization failed", e);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // --- PUBLIC ROUTES ---

  app.get("/api/questions", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const { subject, year, chapter, difficulty, testId } = req.query;

      if (testId) {
        const testDoc = await getDoc(doc(db, "tests", testId as string));
        if (testDoc.exists()) {
          const testData: any = testDoc.data();
          if (testData?.questionIds && testData.questionIds.length > 0) {
             const questionIds = testData.questionIds.slice(0, 30); 
             if (questionIds.length > 0) {
               const refs = questionIds.map((id: string) => doc(db, "questions", id));
               const docs = await Promise.all(refs.map((r: any) => getDoc(r)));
               const testQuestions = docs.filter((d: any) => d.exists()).map((d: any) => ({ id: d.id, ...d.data() }));
               return res.json(testQuestions);
             }
          }
        }
        return res.json([]);
      }

      let q: any = collection(db, "questions");
      let conditions = [];
      if (subject) conditions.push(where("subject", "==", subject));
      if (year) conditions.push(where("year", "==", Number(year)));
      if (chapter) conditions.push(where("chapter", "==", chapter));
      if (difficulty) conditions.push(where("difficulty", "==", difficulty));
      
      q = firestoreQuery(q, ...conditions, limit(50));
      const snapshot = await getDocs(q);
      const questions = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));
      res.json(questions);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  app.get("/api/questions/:id", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const document = await getDoc(doc(db, "questions", req.params.id));
      if (!document.exists()) return res.status(404).json({ error: "Not found" });
      res.json({ id: document.id, ...document.data() });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch question" });
    }
  });

  // --- AUTHENTICATED ROUTES (Mocked auth middleware check for now) ---

  app.get("/api/analytics/:uid", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const { uid } = req.params;
      const snapshot = await getDocs(firestoreQuery(collection(db, "attempts"), where("uid", "==", uid)));
      const attempts = snapshot.docs.map((doc: any) => doc.data());
      
      // Basic AI logic for analysis
      const stats = {
        total: attempts.length,
        avgScore: attempts.reduce((acc: number, curr: any) => acc + (curr.score || 0), 0) / (attempts.length || 1),
        accuracy: attempts.reduce((acc: number, curr: any) => acc + (curr.accuracy || 0), 0) / (attempts.length || 1),
      };
      
      res.json({ stats, attempts });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  // --- AI ROUTES ---

  app.post("/api/ai/coach", async (req, res) => {
    try {
      const { prompt } = req.body;
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      res.json({ text: result.text });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to generate AI feedback" });
    }
  });

  app.post("/api/ai/recommendations", async (req, res) => {
    try {
      const { weakTopics, performance } = req.body;
      const prompt = `Based on these weak topics: ${weakTopics.join(", ")} and performance: ${performance}, recommend 5 specific sub-topics and question types to focus on for JEE. Return in a valid JSON format: { "recommendations": [], "rationale": "" }`;
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      const text = result.text || "";
      const cleaned = text.replace(/```json|```/g, "").trim();
      res.json(JSON.parse(cleaned));
    } catch (error) {
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  // --- ADMIN & TESTS ROUTES ---

  app.get("/api/tests", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const snapshot = await getDocs(collection(db, "tests"));
      const tests = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));
      res.json(tests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tests" });
    }
  });

  app.post("/api/tests/generate", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const { subject, year, chapter, difficulty, count = 30, uid, avoidHistory, weakTopicsMode, pastAttempts = [] } = req.body;
      
      let q: any = collection(db, "questions");
      let conditions = [];
      if (subject) conditions.push(where("subject", "==", subject));
      if (year) conditions.push(where("year", "==", Number(year)));
      
      // Fetch more than 'count' to allow server-side filtering & shuffling
      q = firestoreQuery(q, ...conditions, limit(200));
      const snapshot = await getDocs(q);
      let questions = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));

      // Advanced filtering on Server
      if (chapter) {
        questions = questions.filter((q: any) => q.chapter === chapter);
      }
      if (difficulty) {
        questions = questions.filter((q: any) => q.difficulty === difficulty);
      }

      if (avoidHistory && uid && pastAttempts.length > 0) {
          const userHistoryIds = new Set();
          pastAttempts.forEach((data: any) => {
              if (data.answers) {
                  Object.keys(data.answers).forEach(qId => userHistoryIds.add(qId));
              }
          });
          questions = questions.filter((q: any) => !userHistoryIds.has(q.id));
      }

      // Weak Topic Priority
      if (weakTopicsMode && uid && pastAttempts.length > 0) {
             const topicScores: Record<string, { total: number, correct: number }> = {};
             pastAttempts.forEach((data: any) => {
                 if (!data.answers || !data.questions) return;
                 data.questions.forEach((qObj: any) => {
                     const isCorrect = data.answers[qObj.id] === qObj.correctAnswer;
                     const top = qObj.chapter || 'unknown';
                     if (!topicScores[top]) topicScores[top] = { total: 0, correct: 0 };
                     topicScores[top].total += 1;
                     if (isCorrect) topicScores[top].correct += 1;
                 });
             });
             const weakTopics = Object.keys(topicScores)
                .filter(t => (topicScores[t].correct / topicScores[t].total) < 0.6);

             questions.sort((a: any, b: any) => {
                const aIsWeak = weakTopics.includes(a.chapter) ? 1 : 0;
                const bIsWeak = weakTopics.includes(b.chapter) ? 1 : 0;
                return bIsWeak - aIsWeak; // Descending
             });
      } else {
         // Shuffle (important for randomness)
         questions = questions.sort(() => Math.random() - 0.5);
      }

      // Difficulty Balancing (only if difficulty not forced)
      if (!difficulty && questions.length >= count) {
         const easy = questions.filter((q: any) => q.difficulty === "easy");
         const medium = questions.filter((q: any) => q.difficulty === "medium");
         const hard = questions.filter((q: any) => q.difficulty === "hard");
         
         const numEasy = Math.max(0, Math.floor(count * 0.3));
         const numMedium = Math.max(0, Math.floor(count * 0.5));
         const numHard = count - numEasy - numMedium;

         questions = [
            ...easy.slice(0, numEasy),
            ...medium.slice(0, numMedium),
            ...hard.slice(0, numHard)
         ];
      } else {
         questions = questions.slice(0, Number(count));
      }

      const questionIds = questions.map((q: any) => q.id);

      if (questionIds.length === 0) {
        return res.status(404).json({ error: "No questions found matching criteria after smart filtering" });
      }

      const testData = {
        uid: uid || "anonymous",
        title: `Smart Custom Test (${questionIds.length} Qs)`,
        type: "custom_pyq",
        duration: questionIds.length * 2, // Assuming 2 min per Q
        totalQuestions: questionIds.length,
        difficulty: difficulty || "balanced",
        subject: subject || "mixed",
        questionIds,
        createdAt: new Date().toISOString()
      };

      const ref = await addDoc(collection(db, "tests"), testData);
      res.status(201).json({ id: ref.id, ...testData });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate test" });
    }
  });

  app.post("/api/tests", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const testData = req.body;
      const ref = await addDoc(collection(db, "tests"), {
        ...testData,
        createdAt: new Date().toISOString()
      });
      res.status(201).json({ id: ref.id, ...testData });
    } catch (error) {
      res.status(500).json({ error: "Failed to create test" });
    }
  });

  app.put("/api/tests/:id", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const { id } = req.params;
      const testData = req.body;
      await updateDoc(doc(db, "tests", id), testData);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update test" });
    }
  });

  app.delete("/api/tests/:id", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const { id } = req.params;
      await deleteDoc(doc(db, "tests", id));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete test" });
    }
  });

  app.post("/api/questions/bulk", async (req, res) => {
    try {
      if (!db) return res.status(500).json({ error: "Database not initialized" });
      const { questions } = req.body;
      const batch = writeBatch(db);
      questions.forEach((q: any) => {
        const ref = doc(collection(db, "questions"));
        batch.set(ref, { ...q, createdAt: new Date().toISOString() });
      });
      await batch.commit();
      res.json({ success: true, count: questions.length });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || "Failed bulk upload" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
