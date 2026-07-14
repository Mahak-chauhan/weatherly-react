import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">
        🌤 Weatherly
      </h1>

      <button className="theme-btn">
        🌙
      </button>
    </nav>
  );
}

export default Navbar;