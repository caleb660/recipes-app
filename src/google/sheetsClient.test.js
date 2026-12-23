import {parseRecipeRows} from './sheetsClient';

describe('parseRecipeRows', () => {
    it('maps spreadsheet rows into recipe objects', () => {
        const rows = [
            ['Honey Cilantro Chicken', 'Caleb', 'Main Dishes', 'salsa', 'cook'],
            ['Banana Bread', 'Caleb', 'Breads, Rolls', 'bananas', 'bake'],
        ];

        expect(parseRecipeRows(rows)).toEqual([
            {
                id: 0,
                title: 'Honey Cilantro Chicken',
                contributor: 'Caleb',
                category: 'Main Dishes',
                ingredients: 'salsa',
                directions: 'cook',
            },
            {
                id: 1,
                title: 'Banana Bread',
                contributor: 'Caleb',
                category: 'Breads, Rolls',
                ingredients: 'bananas',
                directions: 'bake',
            },
        ]);
    });

    it('returns an empty array for missing values', () => {
        expect(parseRecipeRows()).toEqual([]);
        expect(parseRecipeRows([])).toEqual([]);
    });
});
