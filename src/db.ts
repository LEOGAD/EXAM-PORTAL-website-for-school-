import Database from 'better-sqlite3';

const db = new Database('school.db');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    teacher_id INTEGER
  );

  CREATE TABLE IF NOT EXISTS teachers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    subject_specialty TEXT,
    email TEXT
  );

  CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    dob TEXT,
    class_id INTEGER,
    guardian_name TEXT,
    FOREIGN KEY (class_id) REFERENCES classes(id)
  );

  CREATE TABLE IF NOT EXISTS grades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    subject_id INTEGER NOT NULL,
    ca1 INTEGER DEFAULT 0,
    ca2 INTEGER DEFAULT 0,
    exam INTEGER DEFAULT 0,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (subject_id) REFERENCES subjects(id),
    UNIQUE(student_id, subject_id)
  );
`);

// Seed initial data if empty
const stmt = db.prepare('SELECT count(*) as count FROM classes');
const result = stmt.get() as { count: number };

if (result.count === 0) {
  console.log('Seeding database...');
  
  // Teachers
  const insertTeacher = db.prepare('INSERT INTO teachers (name, subject_specialty, email) VALUES (?, ?, ?)');
  insertTeacher.run('Mr. Anderson', 'Mathematics', 'anderson@school.com');
  insertTeacher.run('Ms. Davis', 'English', 'davis@school.com');
  insertTeacher.run('Mrs. Wilson', 'Science', 'wilson@school.com');

  // Classes
  const insertClass = db.prepare('INSERT INTO classes (name, teacher_id) VALUES (?, ?)');
  insertClass.run('JSS 1', 1);
  insertClass.run('JSS 2', 2);
  insertClass.run('SSS 1', 3);

  // Subjects
  const insertSubject = db.prepare('INSERT INTO subjects (name, code) VALUES (?, ?)');
  insertSubject.run('Mathematics', 'MTH101');
  insertSubject.run('English Language', 'ENG101');
  insertSubject.run('Basic Science', 'BSC101');
  insertSubject.run('Social Studies', 'SOS101');

  // Students
  const insertStudent = db.prepare('INSERT INTO students (name, dob, class_id, guardian_name) VALUES (?, ?, ?, ?)');
  insertStudent.run('John Doe', '2010-05-15', 1, 'Jane Doe');
  insertStudent.run('Alice Smith', '2010-08-22', 1, 'Bob Smith');
  insertStudent.run('Michael Brown', '2009-02-10', 2, 'Sarah Brown');
  
  // Grades (Sample)
  const insertGrade = db.prepare('INSERT INTO grades (student_id, subject_id, ca1, ca2, exam) VALUES (?, ?, ?, ?, ?)');
  insertGrade.run(1, 1, 15, 18, 50); // John Doe, Math
  insertGrade.run(1, 2, 12, 14, 45); // John Doe, English
  insertGrade.run(2, 1, 18, 19, 55); // Alice Smith, Math
}

export default db;
