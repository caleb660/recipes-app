import {createSlice} from '@reduxjs/toolkit'

const MILLIS_IN_HOUR = 3500000;
const setInitialState = () => {
    const lastSave = sessionStorage.getItem("lastRecipeSave");
    const recipesCaleb = sessionStorage.getItem("recipesCaleb");
    if (lastSave && recipesCaleb && lastSave > (new Date()).getTime() - MILLIS_IN_HOUR) {
        return {recipesCaleb: JSON.parse(recipesCaleb), recipesLoaded: true, isAuthenticated: false};
    }
    return {recipesCaleb: [], recipesLoaded: false, isAuthenticated: false};
}

const initialState = setInitialState();
export const recipeSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        setRecipes: (state, action) => {
            state.recipesCaleb = action.payload;
            state.recipesLoaded = action.payload.length !== 0;
            if (action.payload.length === 0) {
                sessionStorage.removeItem("lastRecipeSave");
            } else {
                sessionStorage.setItem("lastRecipeSave", (new Date()).getTime());
            }
            sessionStorage.setItem("recipesCaleb", JSON.stringify(action.payload));
        },
        setRecipe: (state, action) => {
            let newRecipe = action.payload;
            newRecipe.id = state.recipesCaleb.length;
            state.recipesCaleb = [...state.recipesCaleb, newRecipe];
            sessionStorage.setItem("recipesCaleb", JSON.stringify(state.recipesCaleb));
        },
        setAuthenticated: (state, action) => {
            state.isAuthenticated = action.payload;
        },
    },
})

// Action creators are generated for each case reducer function
export const {setRecipes, setRecipe, setAuthenticated} = recipeSlice.actions

export default recipeSlice.reducer