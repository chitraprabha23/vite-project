function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <nav aria-label="Main navigation">
        <a href="#dashboard">Dashboard</a>
        <a href="#students">Students</a>
        <a href="#add-student">Add Student</a>
      </nav>
    </aside>
  );
}

export default Sidebar;