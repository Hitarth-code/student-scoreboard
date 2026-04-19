import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 

    
    if (name.trim() === "" || score === "") {
      alert("Please fill in both fields!");
      return;
    }

    
    addStudent(name, score);

   
    setName("");
    setScore("");
  };

  return (
    <div className="form-container">
      <h2> Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name:</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Score (0–100):</label>
          <input
            type="number"
            placeholder="Enter score"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            min="0"
            max="100"
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;