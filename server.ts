import express from "express";
import { createServer as createViteServer } from "vite";
import db from "./src/db";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Routes ---

  // Students
  app.get("/api/students", (req, res) => {
    const stmt = db.prepare(`
      SELECT s.*, c.name as class_name 
      FROM students s 
      LEFT JOIN classes c ON s.class_id = c.id
    `);
    const students = stmt.all();
    res.json(students);
  });

  app.post("/api/students", (req, res) => {
    const { name, dob, class_id, guardian_name } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO students (name, dob, class_id, guardian_name) VALUES (?, ?, ?, ?)');
      const info = stmt.run(name, dob, class_id, guardian_name);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  });

  // Classes
  app.get("/api/classes", (req, res) => {
    const stmt = db.prepare('SELECT * FROM classes');
    res.json(stmt.all());
  });
  
  app.post("/api/classes", (req, res) => {
    const { name, teacher_id } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO classes (name, teacher_id) VALUES (?, ?)');
      const info = stmt.run(name, teacher_id);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  });

  // Teachers
  app.get("/api/teachers", (req, res) => {
    const stmt = db.prepare('SELECT * FROM teachers');
    res.json(stmt.all());
  });

  app.post("/api/teachers", (req, res) => {
    const { name, subject_specialty, email } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO teachers (name, subject_specialty, email) VALUES (?, ?, ?)');
      const info = stmt.run(name, subject_specialty, email);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  });

  // Subjects
  app.get("/api/subjects", (req, res) => {
    const stmt = db.prepare('SELECT * FROM subjects');
    res.json(stmt.all());
  });

  app.post("/api/subjects", (req, res) => {
    const { name, code } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO subjects (name, code) VALUES (?, ?)');
      const info = stmt.run(name, code);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  });

  // Grades
  app.get("/api/grades", (req, res) => {
    const { class_id, subject_id } = req.query;
    
    let query = `
      SELECT g.*, s.name as student_name, s.class_id, sub.name as subject_name
      FROM students s
      LEFT JOIN grades g ON s.id = g.student_id AND g.subject_id = ?
      LEFT JOIN subjects sub ON sub.id = ?
      WHERE 1=1
    `;
    
    const params: any[] = [subject_id, subject_id];

    if (class_id) {
      query += ` AND s.class_id = ?`;
      params.push(class_id);
    }

    const stmt = db.prepare(query);
    const grades = stmt.all(...params);
    res.json(grades);
  });

  app.post("/api/grades", (req, res) => {
    const { student_id, subject_id, ca1, ca2, exam } = req.body;
    
    // Validation
    if (ca1 > 20 || ca2 > 20 || exam > 60) {
      return res.status(400).json({ error: "Invalid scores. CA must be <= 20, Exam <= 60." });
    }

    try {
      const stmt = db.prepare(`
        INSERT INTO grades (student_id, subject_id, ca1, ca2, exam)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(student_id, subject_id) DO UPDATE SET
        ca1 = excluded.ca1,
        ca2 = excluded.ca2,
        exam = excluded.exam
      `);
      const info = stmt.run(student_id, subject_id, ca1, ca2, exam);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    const path = await import("path");
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
