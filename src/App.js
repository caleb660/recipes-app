import React from 'react';
import {HashRouter, Route, Routes} from 'react-router-dom';
import AllRecipes from "./components/allRecipes";
import Recipe from "./components/recipe";
import Main from "./components/main";
import AddRecipe from "./components/addRecipe";
import LoginPage from "./components/loginPage";
import RecipesLoader from "./components/recipesLoader";
import RecipesWakeLock from "./components/recipesWakeLock";
import {ProtectedRoute} from "./components/protectedRoute";
import {useSelector} from "react-redux";

const App = () => {
    let isAuthenticated = useSelector((state) => state.recipes.isAuthenticated);
    return (
        <HashRouter>
            <RecipesLoader/>
            <RecipesWakeLock/>
            <Routes>
                <Route path="/" element={<Main/>}/>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/recipes" element={<AllRecipes/>}/>
                <Route path="/recipes/add" element={
                    <ProtectedRoute isLoggedIn={isAuthenticated} path={'add'}>
                        <AddRecipe/>
                    </ProtectedRoute>
                }/>
                <Route path="/recipes/:id" element={<Recipe/>}/>
            </Routes>
        </HashRouter>
    );
};
export default App;
