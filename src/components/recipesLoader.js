import {useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchRecipes} from '../google/sheetsClient';
import {setRecipes, setRecipesLoadFailed} from '../redux/recipeSlice';

/**
 * Loads recipes with the public API key (no Google sign-in).
 */
const RecipesLoader = () => {
    const dispatch = useDispatch();
    const recipesLoaded = useSelector((state) => state.recipes.recipesLoaded);
    const recipesLoadFailed = useSelector((state) => state.recipes.recipesLoadFailed);
    const fetchStarted = useRef(false);

    useEffect(() => {
        if (recipesLoaded || recipesLoadFailed || fetchStarted.current) {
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
                if (!cancelled) {
                    dispatch(setRecipesLoadFailed());
                }
            });

        return () => {
            cancelled = true;
        };
    }, [dispatch, recipesLoaded, recipesLoadFailed]);

    return null;
};

export default RecipesLoader;
