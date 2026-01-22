import { useState } from "react";

export default function RubriqueForm() {
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Rubrique ajoutée: ${nom} - ${prix} DH`);
    setNom("");
    setPrix("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-4 p-4 border rounded shadow"
      style={{ maxWidth: "400px", backgroundColor: "white" }}
    >
      <div className="mb-3">
        <label className="form-label">Nom Rubrique</label>
        <input
          type="text"
          className="form-control"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Prix Rubrique</label>
        <input
          type="number"
          className="form-control"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-success w-100">
        Ajouter
      </button>
    </form>
  );
}
