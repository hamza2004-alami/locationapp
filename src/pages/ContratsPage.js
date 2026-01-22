import ContractTable from "../components/ContractTable";

export default function ContratsPage() {
  const contrats = [
    { num: 101, client: "Yanis", appareil: "Laptop", montant: 3500 },
    { num: 102, client: "Zaki", appareil: "Imprimante", montant: 2000 },
    { num: 103, client: "Mokhtar", appareil: "Pc Gamer", montant: 17800 },
    { num: 104, client: "Samir", appareil: "Chaise Gamer", montant: 3500 },
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Liste des Contrats</h2>
      <ContractTable contrats={contrats} />
    </div>
  );
}
