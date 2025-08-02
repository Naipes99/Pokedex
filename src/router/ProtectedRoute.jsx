import { Navigate } from "react-router-dom";
import { useTrainer } from "../context/TrainerContext";

const ProtectedRoute = ({ children }) => {
  const { trainerName } = useTrainer();

  if (!trainerName) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;