import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { name: "Alice", present: false },
    { name: "Bob", present: false },
    { name: "Charlie", present: false },
  ]);

  const toggleAttendance = (index) => {
    const updatedStudents = [...students];
    updatedStudents[index].present = !updatedStudents[index].present;
    setStudents(updatedStudents);
  };

  return (
    <div className="App">
      <h1>Attendance Tracker</h1>

      {students.map((student, index) => (
        <div key={index}>
          <span>{student.name} </span>
          <button onClick={() => toggleAttendance(index)}>
            {student.present ? "Present" : "Absent"}
          </button>
        </div>
      ))}

      <hr />
      <p>
        Present: {students.filter((s) => s.present).length} / {students.length}
      </p>
    </div>
  );
}

export default App;
