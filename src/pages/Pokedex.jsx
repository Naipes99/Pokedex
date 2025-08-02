import { useEffect, useState } from "react";
import { getAllPokemons, getPokemonByUrl } from "../services/pokemonAPI";
import PokemonCard from "../components/PokemonCard";
import { useTrainer } from "../context/TrainerContext";
import axios from "axios";

const Pokedex = () => {
  const { trainerName } = useTrainer();
  const [pokemons, setPokemons] = useState([]);
  const [types, setTypes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const pokemonsPerPage = 12;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const basicList = await getAllPokemons(150, 0);
        const detailedList = await Promise.all(
          basicList.map((p) => getPokemonByUrl(p.url))
        );
        setPokemons(detailedList);
      } catch (error) {
        console.error("Error cargando Pokémon:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const getTypes = async () => {
      try {
        const res = await axios.get("https://pokeapi.co/api/v2/type");
        setTypes(res.data.results);
      } catch (err) {
        console.error("Error al cargar los tipos:", err);
      }
    };

    getTypes();
  }, []);

  const filteredPokemons = pokemons.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType =
      selectedType === "all" ||
      p.types.some((t) => t.type.name === selectedType);
    return matchesSearch && matchesType;
  });

  const totalPages = Math.ceil(filteredPokemons.length / pokemonsPerPage);
  const startIndex = (currentPage - 1) * pokemonsPerPage;
  const endIndex = startIndex + pokemonsPerPage;
  const pokemonsToShow = filteredPokemons.slice(startIndex, endIndex);

  return (
    <div className="pokedex-container">
      <h2>¡Hola {trainerName}!</h2>
      <p>Busca tu Pokémon favorito o filtra por tipo:</p>

      <div className="pokedex-controls">
        <input
          type="text"
          placeholder="Buscar por nombre"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="pokedex-input"
        />

        <select
          value={selectedType}
          onChange={(e) => {
            setSelectedType(e.target.value);
            setCurrentPage(1);
          }}
          className="pokedex-select"
        >
          <option value="all">Todos</option>
          {types.map((type) => (
            <option key={type.name} value={type.name}>
              {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="pokedex-grid">
        {pokemonsToShow.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <div className="pagination">
        <button
          className="pagination-button"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        <span>Página {currentPage} de {totalPages}</span>

        <button
          className="pagination-button"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Pokedex;