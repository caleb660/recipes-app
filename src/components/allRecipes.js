import React from 'react';
import {Link} from 'react-router-dom';

import Toolbar from './toolbar';
import {useSelector} from "react-redux";

const AllRecipes = () => {
    const recipes = useSelector((state) => state.recipes.recipesCaleb);
    const recipesLoadFailed = useSelector((state) => state.recipes.recipesLoadFailed);

    const arrangeRecipes = (header, arr) => {
        if (arr !== undefined && arr.length !== 0) {
            return (
                <section className="recipe-category" aria-labelledby={`category-${header.replace(/\W+/g, '-').toLowerCase()}`}>
                    <h2 className="sectionHeader" id={`category-${header.replace(/\W+/g, '-').toLowerCase()}`}>
                        {header}
                    </h2>
                    <div className="recipe-category__list">
                        {arr.map(recipe =>
                            <Link key={recipe.id} to={"/recipes/" + recipe.id}>
                                <div className="recipeTitle">
                                    {recipe.title}
                                </div>
                            </Link>
                        )}
                    </div>
                </section>
            );
        }
    }

    const sortAlpha = (a, b) => {
        return a.title.localeCompare(b.title);
    }

    const getAllRecipes = () => {
        if (recipes.length !== 0) {
            return (
                <div className="allRecipes">
                    {arrangeRecipes("Appetizers, Beverages", recipes.filter(r => r.category === "Appetizers, Beverages").sort(sortAlpha))}
                    {arrangeRecipes("Soups, Salads", recipes.filter(r => r.category === "Soups, Salads").sort(sortAlpha))}
                    {arrangeRecipes("Breads, Rolls", recipes.filter(r => r.category === "Breads, Rolls").sort(sortAlpha))}
                    {arrangeRecipes("Main Dishes", recipes.filter(r => r.category === "Main Dishes").sort(sortAlpha))}
                    {arrangeRecipes("Side Dishes", recipes.filter(r => r.category === "Side Dishes").sort(sortAlpha))}
                    {arrangeRecipes("Desserts", recipes.filter(r => r.category === "Desserts").sort(sortAlpha))}
                    {arrangeRecipes("Miscellaneous", recipes.filter(r => r.category === "Miscellaneous").sort(sortAlpha))}
                </div>
            );
        } else if (recipesLoadFailed) {
            return (
                <div className="recipes-load-error" role="alert">
                    <p>Could not load recipes. The site may be missing its Google Sheets API key in the published build.</p>
                    <p className="recipes-load-error__hint">
                        Try again later, or open this app from a device that has loaded recipes before.
                    </p>
                </div>
            );
        } else {
            return (
                <div className="loading-state">
                    <div className="loader" role="status" aria-label="Loading recipes"/>
                </div>
            );
        }
    }

    return (
        <div>
            <Toolbar/>
            <main className="page page--recipes">
                {getAllRecipes()}
            </main>
        </div>
    );
};


export default AllRecipes;