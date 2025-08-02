import { createContext, useReducer, useContext } from "react";

const initialState = {
  trainerName: "",
};

const SET_TRAINER_NAME = "SET_TRAINER_NAME";

const trainerReducer = (state, action) => {
  switch (action.type) {
    case SET_TRAINER_NAME:
      return { ...state, trainerName: action.payload };
    default:
      return state;
  }
};

const TrainerContext = createContext();

export const TrainerProvider = ({ children }) => {
  const [state, dispatch] = useReducer(trainerReducer, initialState);

  const setTrainerName = (name) => {
    dispatch({ type: SET_TRAINER_NAME, payload: name });
  };

  return (
    <TrainerContext.Provider value={{ ...state, setTrainerName }}>
      {children}
    </TrainerContext.Provider>
  );
};

export const useTrainer = () => useContext(TrainerContext);
