import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* أيقونة + اسم التطبيق */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/home">
          <i className="bi bi-box-seam fs-4"></i>
          <span>LocationApp</span>
        </Link>

        {/* زر التوسيع فـ الهاتف */}
        <button
          className="navbar-toggler border-0 shadow-sm"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* القائمة */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white me-3" style={{ fontSize: "1.1rem", fontWeight: "500" }} to="/">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white me-3" style={{ fontSize: "1.1rem", fontWeight: "500" }} to="/home">
                Accueil
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white me-3" style={{ fontSize: "1.1rem", fontWeight: "500" }} to="/appareils">
                Appareils
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white me-3" style={{ fontSize: "1.1rem", fontWeight: "500" }} to="/contrats">
                Contrats
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white me-3" style={{ fontSize: "1.1rem", fontWeight: "500" }} to="/rubriques">
                Rubriques
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
