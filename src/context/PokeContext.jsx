import { createContext, useReducer } from "react"
import PokeReducer from "./PokeReducer";

const PokeContext = createContext();

export const PokeProvider = ({ children }) => {

    const initialState = {
        pokemon: null,
        life: 3,
        score: 0,
        questions: -1
    }

    const [state, dispatch] = useReducer(PokeReducer, initialState)

    return (
        <PokeContext.Provider value={{ ...state, dispatch }}>
            {children}
        </PokeContext.Provider>
    )

}




export default PokeContext