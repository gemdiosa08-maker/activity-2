import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [studentNo, setStudentNo] = useState("");
  const [name, setName] = useState("");

  const addStudent = () => {
    if (studentNo.trim() === "" || name.trim() === "") return;

    const newStudent = {
      no: studentNo,
      name: name,
    };

    setStudents([...students, newStudent]);
    setStudentNo("");
    setName("");
  };

  return (
    <div className="container">
      <h2 className="title">Student List (BSIT 2D)</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Student No."
          value={studentNo}
          onChange={(e) => setStudentNo(e.target.value)}
          className="input"
        />

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />

        <button onClick={addStudent} className="button">
          Add Student
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Student No.</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="2" className="empty">
                No students added yet.
              </td>
            </tr>
          ) : (
            students.map((student, index) => (
              <tr key={index}>
                <td>{student.no}</td>
                <td>{student.name}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
