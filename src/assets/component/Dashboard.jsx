function Dashboard({ students }) {
  return (
    <section id="dashboard">

      <h2>Dashboard</h2>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <p>4</p>
        </div>

        <div className="card">
          <h3>Status</h3>
          <p>Active</p>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;