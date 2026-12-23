import {createSlice} from '@reduxjs/toolkit'

const MILLIS_IN_HOUR = 3500000;
const setInitialState = () => {
    const lastSave = sessionStorage.getItem("lastRecipeSave");
    const recipesCaleb = sessionStorage.getItem("recipesCaleb");
    if (lastSave && recipesCaleb && lastSave > (new Date()).getTime() - MILLIS_IN_HOUR) {
        return {
            recipesCaleb: JSON.parse(recipesCaleb),
            recipesLoaded: true,
            recipesLoadFailed: false,
            isAuthenticated: false,
        };
    }
    return {
        recipesCaleb: [],
        recipesLoaded: false,
        recipesLoadFailed: false,
        isAuthenticated: false,
    };
}

const initialState = setInitialState();
export const recipeSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        setRecipesLoadFailed: (state) => {
            state.recipesLoadFailed = true;
            state.recipesLoaded = false;
        },
        setRecipes: (state, action) => {
            state.recipesCaleb = action.payload;
            state.recipesLoaded = action.payload.length !== 0;
            state.recipesLoadFailed = false;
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
export const {setRecipes, setRecipesLoadFailed, setRecipe, setAuthenticated} = recipeSlice.actions

export default recipeSlice.reducer