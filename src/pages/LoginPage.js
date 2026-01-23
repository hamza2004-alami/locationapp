import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [numType, setNumType] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (numType === "admin" && password === "1234") {
      navigate("/home");
    } else {
      alert("Identifiants incorrects !");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Authentification</h2>
      <form className="mx-auto" style={{ maxWidth: "400px" }}>
        <div className="mb-3">
          <label className="form-label">Numéro type</label>
          <input
            type="text"
            className="form-control"
            value={numType}
            onChange={(e) => setNumType(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Mot de passe</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="button" className="btn btn-primary w-100" onClick={handleLogin}>
          Se connecter
        </button>
      </form>
    </div>
  );
}
