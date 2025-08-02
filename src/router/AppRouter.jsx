import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Pokedex from "../pages/Pokedex";
import PokemonDetail from "../pages/PokemonDetail";
import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/pokedex"
        element={
          <ProtectedRoute>
            <Pokedex />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pokedex/:id"
        element={
          <ProtectedRoute>
            <PokemonDetail />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRouter;