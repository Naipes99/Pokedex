import axios from "axios";

const BASE_URL = "https://pokeapi.co/api/v2";

export const getAllPokemons = async (limit = 20, offset = 0) => {
  const url = `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`;
  const res = await axios.get(url);
  return res.data.results;
};

export const getPokemonByUrl = async (url) => {
  const res = await axios.get(url);
  return res.data;
};