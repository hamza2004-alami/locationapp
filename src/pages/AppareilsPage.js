import AppareilCard from "../components/AppareilCard";

export default function AppareilsPage() {
  const appareils = [
    { num: 1, nom: "Laptop", prix: 5000 },
    { num: 2, nom: "Imprimante", prix: 2000 },
    { num: 3, nom: "Pc Gamer", prix: 17800 },
    { num: 4, nom: "Chaise Gamer ", prix: 3500 },
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Liste des Appareils</h2>
      <div className="row">
        {appareils.map((app) => (
          <div className="col-md-4" key={app.num}>
            <AppareilCard appareil={app} />
          </div>
        ))}
      </div>
    </div>
  );
}
