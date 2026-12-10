function StudentList({ students }) {
  return (
    <section id="students">

      <h2>Student Details</h2>

      <table>
        <caption>Registered Student Information</caption>

        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Register Number</th>
            <th scope="col">Department</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.registerNo}</td>
              <td>{student.department}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </section>
  );
}

export default StudentList;