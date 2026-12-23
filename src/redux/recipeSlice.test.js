import reducer, {setAuthenticated, setRecipes, setRecipe} from './recipeSlice';

describe('recipeSlice auth vs recipes', () => {
    const baseState = {
        recipesCaleb: [],
        recipesLoaded: false,
        recipesLoadFailed: false,
        isAuthenticated: false,
    };

    it('loads recipes without marking the user authenticated', () => {
        const next = reducer(baseState, setRecipes([
            {id: 0, title: 'Test', contributor: 'A', category: 'Desserts', ingredients: 'x', directions: 'y'},
        ]));

        expect(next.recipesLoaded).toBe(true);
        expect(next.recipesCaleb).toHaveLength(1);
        expect(next.isAuthenticated).toBe(false);
    });

    it('tracks authentication separately from recipe loading', () => {
        const withRecipes = reducer(baseState, setRecipes([
            {id: 0, title: 'Test', contributor: 'A', category: 'Desserts', ingredients: 'x', directions: 'y'},
        ]));
        const loggedIn = reducer(withRecipes, setAuthenticated(true));
        const loggedOut = reducer(loggedIn, setAuthenticated(false));

        expect(loggedIn.isAuthenticated).toBe(true);
        expect(loggedIn.recipesLoaded).toBe(true);
        expect(loggedOut.isAuthenticated).toBe(false);
        expect(loggedOut.recipesCaleb).toHaveLength(1);
    });

    it('appends a newly added recipe locally', () => {
        const withRecipes = reducer(baseState, setRecipes([
            {id: 0, title: 'Old', contributor: 'A', category: 'Desserts', ingredients: 'x', directions: 'y'},
        ]));
        const next = reducer(withRecipes, setRecipe({
            title: 'New',
            contributor: 'B',
            category: 'Main Dishes',
            ingredients: 'a',
            directions: 'b',
        }));

        expect(next.recipesCaleb).toHaveLength(2);
        expect(next.recipesCaleb[1].id).toBe(1);
        expect(next.recipesCaleb[1].title).toBe('New');
    });
});
