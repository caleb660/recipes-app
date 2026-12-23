import {useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchRecipes} from '../google/sheetsClient';
import {setRecipes} from '../redux/recipeSlice';

/**
 * Loads recipes with the public API key (no Google sign-in).
 */
const RecipesLoader = () => {
    const dispatch = useDispatch();
    const recipesLoaded = useSelector((state) => state.recipes.recipesLoaded);
    const fetchStarted = useRef(false);

    useEffect(() => {
        if (recipesLoaded || fetchStarted.current) {
            return;
        }

        fetchStarted.current = true;
        let cancelled = false;
        fetchRecipes()
            .then((recipes) => {
                if (!cancelled) {
                    dispatch(setRecipes(recipes));
                }
            })
            .catch((error) => {
                fetchStarted.current = false;
                console.error('Failed to load recipes', error);
            });

        return () => {
            cancelled = true;
        };
    }, [dispatch, recipesLoaded]);

    return null;
};

export default RecipesLoader;
