import { useState } from "react";

function StudentForm({ addStudent }) {

  const [name, setName] = useState("");
  const [registerNo, setRegisterNo] = useState("");
  const [department, setDepartment] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !registerNo.trim() || !department) {
      return;
    }

    addStudent({
      id: Date.now(),
      name: name,
      registerNo: registerNo,
      department: department
    });

    setName("");
    setRegisterNo("");
    setDepartment("");
  }

  return (
    <section id="add-student">

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="registerNo">Register Number</label>
        <input
          id="registerNo"
          type="text"
          value={registerNo}
          onChange={(e) => setRegisterNo(e.target.value)}
          required
        />

        <label htmlFor="department">Department</label>
        <select
          id="department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        >
          <option value="">Select Department</option>
          <option value="MCA">MCA</option>
          <option value="BCA">BCA</option>
          <option value="B.Sc IT">B.Sc IT</option>
          <option value="MBA">MBA</option>
        </select>

        <button type="submit">Add Student</button>

      </form>

    </section>
  );
}

export default StudentForm;