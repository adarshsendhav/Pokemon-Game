const PokeReducer = (state, action) => {

    switch (action.type) {
        case "FETCH_POKEMON":
            return {
                ...state,
                pokemon: action.payload,
                questions: state.questions + 1
            }
        case "INCREASE_SCORE":
            return {
                ...state,
                score: state.score + 10
            }
        case "DECREASE_LIFE":
            return {
                ...state,
                life: state.life - 1
            }


        default:
            return state;
    }



}

export default PokeReducer