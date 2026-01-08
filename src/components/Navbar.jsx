function Navbar() {
  return (
    <aside className="sidebar" id="sidebar">
      <nav className="nav">
        <div className="nav-logo">
          <a href="#" className="nav-logo-text">M</a>
        </div>

        <ul className="nav-list">
          <li className="nav-item"><a href="#home" className="nav-link active-link">Home</a></li>
          <li className="nav-item"><a href="#about" className="nav-link">About</a></li>
          <li className="nav-item"><a href="#skills" className="nav-link">Skills</a></li>
          <li className="nav-item"><a href="#work" className="nav-link">Work</a></li>
          <li className="nav-item"><a href="#services" className="nav-link">Services</a></li>
          <li className="nav-item"><a href="#contact" className="nav-link">Contact</a></li>
        </ul>
      </nav>
    </aside>
  );
}

export default Navbar;

