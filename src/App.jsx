import React from "react";
import StudentCard from "./components/StudentCard";
import { activeStudents, alumniStudents } from "./data/students";

function mostCommonSkill(allStudents) {
  const freq = {};
  allStudents.forEach(s => {
    (s.skills || []).forEach(skill => {
      const key = skill.trim();
      freq[key] = (freq[key] || 0) + 1;
    });
  });
  const entries = Object.entries(freq);
  if (entries.length === 0) return "—";
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0]; // top skill
}

export default function App() {
  const allStudents = [...activeStudents, ...alumniStudents];
  const totalCount = allStudents.length;
  const activeCount = activeStudents.length;
  const alumniCount = alumniStudents.length;
  const topSkill = mostCommonSkill(allStudents);

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch</p>
      </header>

      <section className="stats">
        <h2>Directory Statistics</h2>
        <p>Total students: <strong>{totalCount}</strong></p>
        <p>
          Active: <strong>{activeCount}</strong> &nbsp;|&nbsp; Alumni: <strong>{alumniCount}</strong>
        </p>
        <p>Most common skill: <strong>{topSkill}</strong></p>
      </section>

      <section className="group">
        <h2>Active Students</h2>
        <div className="grid">
          {activeStudents.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <section className="group">
        <h2>Alumni</h2>
        <div className="grid">
          {alumniStudents.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>Institute: Global Coding Academy — Full Stack Development</p>
        <p>Contact: <a href="mailto:directory@gca.example.com">directory@gca.example.com</a></p>
        <p>© {new Date().getFullYear()} Student Portal</p>
      </footer>
    </div>
  );
}
