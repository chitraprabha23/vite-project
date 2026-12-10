
import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      roll: "101",
      department: "Computer Science",
      email: "arun@gmail.com",
    },
    {
      id: 2,
      name: "Priya",
      roll: "102",
      department: "Commerce",
      email: "priya@gmail.com",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    roll: "",
    department: "",
    email: "",
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...form, id: editId }
            : student
        )
      );
      setEditId(null);
    } else {
      setStudents([
        ...students,
        { ...form, id: Date.now() },
      ]);
    }

    setForm({
      name: "",
      roll: "",
      department: "",
      email: "",
    });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      roll: student.roll,
      department: student.department,
      email: student.email,
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = students.filter((s) =>
    `${s.name} ${s.roll} ${s.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>🎓 Student Management System</h1>
        <p>Manage student records easily</p>
      </header>

      <div className="dashboard">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <h2>
            {new Set(students.map((s) => s.department)).size}
          </h2>
        </div>
      </div>

      <div className="container">
        <h2>{editId ? "Update Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="roll"
            placeholder="Roll Number"
            value={form.roll}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Student" : "Add Student"}
          </button>
        </form>
      </div>

      <div className="container">
        <h2>Student Records</h2>

        <input
          className="search"
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.roll}</td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.email}</td>
                  <td>
                    <button
                      className="edit"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5">No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <footer>
        Student Management System © 2026
      </footer>
    </div>
  );
}

export default App;
