import { useState } from "react";
import Header from "./components/header"
import StudentTable from "./components/studentTable"
import AddStudentForm from "./components/addStudentForm"
import "./App.css";

function App() {
  
  const [students, setStudents] = useState([
    { id: 1, name: "Student 1", score: 78 },
    { id: 2, name: "Student 2", score: 35 },
    { id: 3, name: "Student 3", score: 55 },
    { id: 4, name: "Student 4", score: 20 },
  ]);

 
  const updateScore = (id, newScore) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, score: Number(newScore) } : student
      )
    );
  };

  const addStudent = (name, score) => {
    const newStudent = {
      id: students.length + 1,
      name: name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  };

  return (
    <div className="app-container">
      <Header />
      <StudentTable students={students} updateScore={updateScore} />
      <AddStudentForm addStudent={addStudent} />
    </div>
  );
}

export default App;