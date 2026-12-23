import React, {useState, useEffect} from 'react';
import Toolbar from './toolbar'
import {useSelector} from "react-redux";

const Recipe = () => {
    const [recipe, setRecipe] = useState({});
    const recipes = useSelector((state) => state.recipes);

    useEffect(() => {
        if (!recipes.recipesLoaded) {
            return;
        }
        let urlParts = window.location.hash.split('/');
        let recipeId = urlParts[urlParts.length - 1];
        let tempRecipe = recipes.recipesCaleb[recipeId];
        if (!tempRecipe) {
            setRecipe(null);
            return;
        }
        tempRecipe = structuredClone(tempRecipe);
        tempRecipe.ingredients = addBreaks(tempRecipe.ingredients);
        tempRecipe.directions = addBreaks(tempRecipe.directions);
        setRecipe(tempRecipe);
    }, [recipes.recipesCaleb, recipes.recipesLoaded]);

    const addBreaks = (string) => {
        string = string + "";
        return string.split(/\r?\n/);
    }

    const getSubsectionTitle = (line) => {
        const trimmed = String(line).trim();
        const match = trimmed.match(/^([^:]+):\s*$/);
        if (!match) {
            return null;
        }
        const title = match[1].trim();
        return title.length > 0 ? title : null;
    }

    const groupLinesBySubsection = (lines) => {
        const groups = [{title: null, lines: []}];
        for (const line of lines) {
            const trimmed = String(line).trim();
            if (!trimmed) {
                continue;
            }
            const subsectionTitle = getSubsectionTitle(line);
            if (subsectionTitle) {
                groups.push({title: subsectionTitle, lines: []});
                continue;
            }
            groups[groups.length - 1].lines.push(line);
        }
        return groups.filter((group) => group.title || group.lines.length > 0);
    }

    const getIngredientLines = (arr) => {
        if (arr === undefined) {
            return null;
        }
        const groups = groupLinesBySubsection(arr);
        let ingredientIndex = 0;

        return (
            <div className="ingredient-list" key={recipe.title}>
                {groups.map((group, groupIndex) => (
                    <div key={`ingredient-group-${groupIndex}`} className="ingredient-group">
                        {group.title ? (
                            <h3 className="recipe-subsection-header">{group.title}</h3>
                        ) : null}
                        {group.lines.length > 0 ? (
                            <ul className="ingredient-group__list">
                                {group.lines.map((value) => {
                                    const id = `ingredient-${ingredientIndex}`;
                                    ingredientIndex += 1;
                                    return (
                                        <li key={id} className="ingredient-item">
                                            <label className="ingredient-item__label" htmlFor={id}>
                                                <input
                                                    id={id}
                                                    type="checkbox"
                                                    className="recipe-checkbox"
                                                />
                                                <span className="ingredient-text">{value}</span>
                                            </label>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : null}
                    </div>
                ))}
            </div>
        );
    }

    const getDirectionSteps = (arr) => {
        if (arr === undefined) {
            return null;
        }
        const groups = groupLinesBySubsection(arr);
        let stepIndex = 0;

        return (
            <div className="recipe-steps-wrapper">
                {groups.map((group, groupIndex) => (
                    <div key={`direction-group-${groupIndex}`} className="direction-group">
                        {group.title ? (
                            <h3 className="recipe-subsection-header">{group.title}</h3>
                        ) : null}
                        {group.lines.length > 0 ? (
                            <ol className="recipe-steps">
                                {group.lines.map((value) => {
                                    stepIndex += 1;
                                    const stepNumber = stepIndex;
                                    return (
                                        <li key={`step-${stepNumber}`} className="recipe-step">
                                            <span
                                                className="recipe-step__number font-serif-editorial"
                                                aria-hidden="true"
                                            >
                                                {stepNumber}
                                            </span>
                                            <p className="recipe-step__text">{value}</p>
                                        </li>
                                    );
                                })}
                            </ol>
                        ) : null}
                    </div>
                ))}
            </div>
        );
    }

    const getRecipeOrLoader = () => {
        if (!recipe) {
            return (
                <h1 className="recipeHeader error">
                    could not retrieve recipe
                </h1>
            );
        } else if (Object.keys(recipe).length !== 0) {
            return (
                <article className="recipe-article">
                    <h1 className="recipeHeader">
                        {recipe.title}
                    </h1>
                    <h2 className="recipeSubHeader">
                        Ingredients
                    </h2>
                    <div className="recipeSection recipeSection--ingredients recipe-section-block">
                        {getIngredientLines(recipe.ingredients)}
                    </div>
                    <h2 className="recipeSubHeader">
                        Directions
                    </h2>
                    <div className="recipeSection recipeSection--directions recipe-section-block">
                        {getDirectionSteps(recipe.directions)}
                    </div>
                    <footer className="recipe-meta">
                        <p className="recipe-meta__item">Type: {recipe.category}</p>
                        <p className="recipe-meta__item">Contributor: {recipe.contributor}</p>
                    </footer>
                </article>);
        } else {
            return (
                <div className="loading-state">
                    <div className="loader" role="status" aria-label="Loading recipe"/>
                </div>
            );
        }
    }

    return (
        <div>
            <Toolbar/>
            <main className="page page--narrow">
                {getRecipeOrLoader()}
            </main>
        </div>
    );
};


export default Recipe;