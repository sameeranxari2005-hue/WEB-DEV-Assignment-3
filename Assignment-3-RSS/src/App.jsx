import { useState } from 'react';
import './App.css';

// 1. StudentRow Component (Reusable) [cite: 30, 32]
const StudentRow = ({ student, onUpdateScore }) => {
  const [inputVal, setInputVal] = useState(student.score);
  const isPass = student.score >= 40; // Pass/Fail logic [cite: 52, 53]

  return (
    <tr>
      <td style={{ fontWeight: 500 }}>{student.name}</td>
      <td style={{ fontSize: '1.1rem' }}>{student.score}</td>
      <td className={isPass ? 'status-pass' : 'status-fail'}>
        {isPass ? 'Pass ✅' : 'Fail ❌'}
      </td>
      <td>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="number" 
            value={inputVal} 
            onChange={(e) => setInputVal(e.target.value)} 
            style={{ width: '70px' }}
          />
          <button onClick={() => onUpdateScore(student.id, parseInt(inputVal) || 0)}>
            Update
          </button>
        </div>
      </td>
    </tr>
  );
};

// 2. AddStudentForm Component [cite: 33]
const AddStudentForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && score !== '') {
      onAdd(name, parseInt(score));
      setName('');
      setScore('');
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Full Student Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        style={{ flex: 2 }}
      />
      <input 
        type="number" 
        placeholder="Score" 
        value={score} 
        onChange={(e) => setScore(e.target.value)} 
        style={{ flex: 1 }}
      />
      <button type="submit" style={{ background: '#10b981', color: '#064e3b' }}>
        + Add Student
      </button>
    </form>
  );
};

// 3. Parent Component (App) [cite: 36]
function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Hrijul Sharma', score: 99 },
    { id: 2, name: 'Abhinav Raj', score: 85 },
    { id: 3, name: 'Vippin jatav', score: 20 },
    { id: 4, name: 'Rahul Singh', score: 80 },
    { id: 5, name: 'Nikhil Yadav', score: 40 }
  ]);

  // Derived State for Stats Dashboard [cite: 16]
  const total = students.length;
  const passed = students.filter(s => s.score >= 40).length;
  const failed = total - passed;
  const avgScore = total > 0 
    ? (students.reduce((acc, s) => acc + s.score, 0) / total).toFixed(1) 
    : 0;

  const updateScore = (id, newScore) => {
    setStudents(students.map(s => s.id === id ? { ...s, score: newScore } : s));
  };

  const addStudent = (name, score) => {
    setStudents([...students, { id: Date.now(), name, score }]);
  };

  return (
    <div className="container">
      <header>
        <h1>🎓 Student Scoreboard</h1>
        <p style={{ color: 'var(--text-dim)' }}>Monitor academic performance in real-time</p>
      </header>

      {/* Summary Dashboard Section */}
      <div className="stats-grid">
        <div className="stat-card"><h3>Total</h3><p>{total}</p></div>
        <div className="stat-card"><h3>Passed</h3><p style={{color: 'var(--primary)'}}>{passed}</p></div>
        <div className="stat-card"><h3>Failed</h3><p style={{color: 'var(--danger)'}}>{failed}</p></div>
        <div className="stat-card"><h3>Avg Score</h3><p style={{color: 'var(--secondary)'}}>{avgScore}</p></div>
      </div>

      <div className="card">
        <h3>Student Records</h3>
        <table>
          <thead>
            <tr><th>Student Name</th><th>Current Score</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {students.map(s => (
              <StudentRow key={s.id} student={s} onUpdateScore={updateScore} />
            ))}
          </tbody>
        </table>

        {/* Add Student Form Component [cite: 33] */}
        <AddStudentForm onAdd={addStudent} />
      </div>
    </div>
  );
}

export default App;