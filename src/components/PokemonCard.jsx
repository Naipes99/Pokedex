import { useNavigate } from "react-router-dom";

const PokemonCard = ({ pokemon }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/pokedex/${pokemon.name}`);
  };

  return (
    <div onClick={handleClick} className="pokemon-card fade-in">
      <img
        src={
          pokemon.sprites?.other["official-artwork"].front_default ||
          "https://via.placeholder.com/150"
        }
        alt={pokemon.name}
        className="pokemon-image"
      />
      <h3>{pokemon.name.toUpperCase()}</h3>
    </div>
  );
};

export default PokemonCard;