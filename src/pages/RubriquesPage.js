import React, { useState } from "react";

export default function RubriquesPage() {
  const [rubriques, setRubriques] = useState([]);
  const [service, setService] = useState("");
  const [prix, setPrix] = useState("");
  const [client, setClient] = useState("");
  const [contratNum, setContratNum] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const servicesDisponibles = {
    Maintenance: 300,
    Installation: 200,
    Assurance: 150,
    Formation: 400,
  };

  const clientsContrats = {
    Yanis: 101,
    Zaki: 102,
    Mokhtar: 103,
    Samir: 104,
  };

  const handleServiceChange = (e) => {
    const selectedService = e.target.value;
    setService(selectedService);
    setPrix(servicesDisponibles[selectedService] || "");
  };

  const handleClientChange = (e) => {
    const selectedClient = e.target.value;
    setClient(selectedClient);
    setContratNum(clientsContrats[selectedClient] || "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!service || !prix || !client || !contratNum) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const newRubrique = {
      num: editIndex !== null ? rubriques[editIndex].num : rubriques.length + 1,
      nom: service,
      prix,
      client,
      contratNum,
    };

    if (editIndex !== null) {
      const updated = [...rubriques];
      updated[editIndex] = newRubrique;
      setRubriques(updated);
      setEditIndex(null);
    } else {
      setRubriques([...rubriques, newRubrique]);
    }

    setService("");
    setPrix("");
    setClient("");
    setContratNum("");
    setSelectedIndex(null);
  };

  const handleDelete = () => {
    if (selectedIndex !== null) {
      setRubriques(rubriques.filter((_, i) => i !== selectedIndex));
      setSelectedIndex(null);
    }
  };

  const handleEdit = () => {
    if (selectedIndex !== null) {
      const r = rubriques[selectedIndex];
      setService(r.nom);
      setPrix(r.prix);
      setClient(r.client);
      setContratNum(r.contratNum);
      setEditIndex(selectedIndex);
    }
  };

  return (
    <div className="container mt-5">
      {/* FORMULAIRE */}
      <div className="d-flex justify-content-center">
        <div
          className="p-4 rounded shadow-lg form-hover"
          style={{
            width: "100%",
            maxWidth: "650px",
            background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
            transition: "all 0.3s ease",
          }}
        >
          <form onSubmit={handleSubmit}>
            <h4 className="text-center mb-4 text-primary">
              {editIndex !== null ? "Modifier Rubrique" : "Ajouter une Rubrique"}
            </h4>

            <div className="mb-3">
              <label className="form-label fw-bold">Service disponible</label>
              <select
                className="form-select"
                value={service}
                onChange={handleServiceChange}
              >
                <option value="">-- Choisir un service --</option>
                {Object.keys(servicesDisponibles).map((s, index) => (
                  <option key={index} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Prix Rubrique (DH)</label>
              <input type="number" className="form-control" value={prix} readOnly />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Nom Client</label>
              <select
                className="form-select"
                value={client}
                onChange={handleClientChange}
              >
                <option value="">-- Choisir un client --</option>
                {Object.keys(clientsContrats).map((c, index) => (
                  <option key={index} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Numéro Contrat</label>
              <input
                type="number"
                className="form-control"
                value={contratNum}
                readOnly
              />
            </div>

            <button type="submit" className="btn btn-success w-100">
              {editIndex !== null ? "✏️ Modifier Rubrique" : "✅ Ajouter Rubrique"}
            </button>
          </form>
        </div>
      </div>

      {/* LIGNE DE SÉPARATION */}
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          margin: "40px auto",
          borderTop: "2px solid #007bff",
          opacity: 0.3,
        }}
      ></div>

      {/* TABLEAU */}
      {rubriques.length > 0 && (
        <div
          className="w-100"
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            paddingTop: "20px",
          }}
        >
          <h4 className="mb-3">Liste des Rubriques ajoutées</h4>
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Numéro</th>
                <th>Service</th>
                <th>Prix</th>
                <th>Client</th>
                <th>Numéro Contrat</th>
              </tr>
            </thead>
            <tbody>
              {rubriques.map((r, index) => (
                <tr
                  key={r.num}
                  onClick={() => setSelectedIndex(index)}
                  style={{
                    cursor: "pointer",
                    backgroundColor:
                      selectedIndex === index ? "#007bff20" : "transparent",
                    border:
                      selectedIndex === index ? "2px solid #007bff" : "none",
                  }}
                >
                  <td>{r.num}</td>
                  <td>{r.nom}</td>
                  <td>{r.prix} DH</td>
                  <td>{r.client}</td>
                  <td>{r.contratNum}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedIndex !== null && (
            <div className="mt-3 d-flex justify-content-end gap-2">
              <button className="btn btn-warning" onClick={handleEdit}>
                ✏️ Modifier la rubrique sélectionnée
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                ❌ Supprimer la rubrique sélectionnée
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
