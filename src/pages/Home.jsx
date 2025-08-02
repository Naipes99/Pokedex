import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTrainer } from "../context/TrainerContext";

const Home = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { setTrainerName } = useTrainer();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim().length === 0) return;

    setTrainerName(name.trim());
    navigate("/pokedex");
  };

  return (
    <div className="home-container">
      <h1 className="home-title">¡Bienvenido, entrenador!</h1>
      <p className="home-subtitle">Ingresa tu nombre para acceder a la Pokédex:</p>

      <form onSubmit={handleSubmit} className="home-form">
        <input
          type="text"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="home-input"
        />
        <button type="submit" className="home-button">
          ¡Entrar!
        </button>
      </form>
    </div>
  );
};

export default Home;