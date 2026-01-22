export default function ContractTable({ contrats }) {
  return (
    <table className="table table-striped table-bordered">
      <thead className="table-dark">
        <tr>
          <th>Numéro</th>
          <th>Client</th>
          <th>Appareil</th>
          <th>Montant</th>
        </tr>
      </thead>
      <tbody>
        {contrats.map((c) => (
          <tr key={c.num}>
            <td>{c.num}</td>
            <td>{c.client}</td>
            <td>{c.appareil}</td>
            <td>{c.montant} DH</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
