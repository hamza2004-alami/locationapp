export default function AppareilCard({ appareil }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{appareil.nom}</h5>
        <p className="card-text">Numéro: {appareil.num}</p>
        <p className="card-text">Prix: {appareil.prix} DH</p>
        <button className="btn btn-outline-primary btn-sm">Détails</button>
      </div>
    </div>
  );
}
