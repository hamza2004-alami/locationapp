import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">LocationApp</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/home">Accueil</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/appareils">Appareils</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contrats">Contrats</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/rubriques">Rubriques</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
