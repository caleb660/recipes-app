import {chromium} from 'playwright';

const BASE = process.env.APP_URL || 'http://localhost:3000';

const assert = (condition, message) => {
    if (!condition) {
        throw new Error(message);
    }
};

const browser = await chromium.launch({headless: true});
const page = await browser.newPage();

try {
    // Viewing recipes should not require login
    await page.goto(`${BASE}/#/recipes`, {waitUntil: 'networkidle'});
    await page.waitForSelector('.recipeTitle', {timeout: 20000});
    const recipeCount = await page.locator('.recipeTitle').count();
    assert(recipeCount > 0, `Expected recipes on /recipes, found ${recipeCount}`);
    assert(!page.url().includes('/login'), `Unexpected login redirect while viewing: ${page.url()}`);
    console.log(`PASS: /recipes loaded ${recipeCount} recipes without sign-in`);

    // Individual recipe page should also work without login
    await page.locator('.recipeTitle').first().click();
    await page.waitForSelector('.recipeHeader', {timeout: 10000});
    const recipeTitle = await page.locator('.recipeHeader').innerText();
    assert(recipeTitle.length > 0, 'Expected a recipe detail title');
    assert(!page.url().includes('/login'), `Unexpected login redirect on recipe detail: ${page.url()}`);
    console.log(`PASS: recipe detail loaded without sign-in ("${recipeTitle}")`);

    // Adding a recipe should require login
    await page.goto(`${BASE}/#/recipes/add`, {waitUntil: 'networkidle'});
    await page.waitForSelector('text=Authenticate With Google', {timeout: 10000});
    assert(page.url().includes('/login'), `Expected redirect to login for add recipe, got ${page.url()}`);
    assert(page.url().includes('pathName=add'), `Expected pathName=add in login URL, got ${page.url()}`);
    console.log('PASS: /recipes/add redirects to login when unauthenticated');

    console.log('All smoke checks passed.');
} finally {
    await browser.close();
}
