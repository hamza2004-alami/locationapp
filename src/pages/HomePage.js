import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="container mt-5 text-center">
      <h2>Bienvenue dans l'application de location</h2>
      <p className="text-muted">
        Utilisez le menu ou les boutons ci-dessous pour accéder aux fonctionnalités.
      </p>

      <div className="mt-4 d-grid gap-3">
        <Link to="/appareils" className="btn btn-primary btn-lg">Gérer les appareils</Link>
        <Link to="/contrats" className="btn btn-success btn-lg">Voir les contrats</Link>
        <Link to="/rubriques" className="btn btn-info btn-lg">Rubriques de service</Link>
      </div>
    </div>
  );
}
