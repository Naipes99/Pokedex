import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const MAX_STAT = 255; // Referencia típica para normalizar barras

const PokemonDetail = () => {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
        setPokemon(res.data);
      } catch (error) {
        console.error("Error al obtener el Pokémon:", error);
      }
    };
    fetchData();
  }, [id]);

  const traducirEstadistica = (stat) => {
    switch (stat) {
      case "hp": return "PS";
      case "attack": return "Ataque";
      case "defense": return "Defensa";
      case "special-attack": return "Ataque Especial";
      case "special-defense": return "Defensa Especial";
      case "speed": return "Velocidad";
      default: return stat;
    }
  };

  if (!pokemon) return <p className="loading">Cargando datos del Pokémon...</p>;

  const image = pokemon.sprites.other["official-artwork"].front_default;

  return (
  <div className="detail-container">
    <div className="detail-card">

      {}
      <div className="detail-left">
        <h1 className="pokemon-name">{pokemon.name.toUpperCase()}</h1>
        <p className="pokedex-id">N.° {pokemon.id.toString().padStart(3, "0")}</p>

        <img
          className="pokemon-image"
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
        />

        <div className="stats-section">
          <h3>Estadísticas</h3>
          <div className="stats-container">
            {pokemon.stats.map((s) => (
              <div key={s.stat.name} className="stat-bar">
                <span className="stat-label">
                  {traducirEstadistica(s.stat.name)}: {s.base_stat}
                </span>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {}
      <div className="detail-right">
        <p className="pokemon-description">
          Después de nacer, crece alimentándose de las semillas de su lomo.
        </p>

        <div className="info-grid">
          <div>
            <span className="info-label">Especie</span>
            <p>Pokémon Semilla</p>
          </div>
          <div>
            <span className="info-label">Altura</span>
            <p>{pokemon.height / 10} m</p>
          </div>
          <div>
            <span className="info-label">Peso</span>
            <p>{pokemon.weight / 10} kg</p>
          </div>
        </div>

        <div className="info-section">
          <h3>Tipo</h3>
          <div className="chip-container">
            {pokemon.types.map((t) => (
              <span key={t.slot} className="chip">{t.type.name}</span>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>Habilidades</h3>
          <div className="chip-container">
            {pokemon.abilities.map((a) => (
              <span key={a.ability.name} className="chip">{a.ability.name}</span>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>Movimientos</h3>
          <div className="chip-container">
            {pokemon.moves
              .filter((m) =>
                m.version_group_details.some(
                  (v) => v.move_learn_method.name === "level-up"
                )
              )
              .slice(0, 10) 
              .map((m) => (
                <span key={m.move.name} className="chip">
                  {m.move.name}
                </span>
              ))}
          </div>
        </div>
      </div>

    </div>
  </div>
);

};

export default PokemonDetail;