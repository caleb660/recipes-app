const CLIENT_ID = process.env.REACT_APP_CLIENT_ID;
const API_KEY = process.env.REACT_APP_API_KEY;
const DISCOVERY_DOC = 'https://sheets.googleapis.com/$discovery/rest?version=v4';
const SCOPES = 'https://www.googleapis.com/auth/spreadsheets';
const SPREADSHEET_ID = '11C_U7Xm2X43oT30uS2T4-T8HcrNLvfW-mYZKuhqEzNg';
const SHEET_RANGE = 'recipeServerSpreadsheet!A2:E';

let gapiInitPromise = null;

export const waitForGapi = () => {
    return new Promise((resolve) => {
        if (window.gapi?.load) {
            resolve();
            return;
        }
        const interval = setInterval(() => {
            if (window.gapi?.load) {
                clearInterval(interval);
                resolve();
            }
        }, 50);
    });
};

export const waitForGis = () => {
    return new Promise((resolve) => {
        if (window.google?.accounts?.oauth2) {
            resolve();
            return;
        }
        const interval = setInterval(() => {
            if (window.google?.accounts?.oauth2) {
                clearInterval(interval);
                resolve();
            }
        }, 50);
    });
};

export const initializeGapiClient = () => {
    if (gapiInitPromise) {
        return gapiInitPromise;
    }

    gapiInitPromise = waitForGapi().then(() => new Promise((resolve, reject) => {
        window.gapi.load('client', async () => {
            try {
                await window.gapi.client.init({
                    apiKey: API_KEY,
                    discoveryDocs: [DISCOVERY_DOC],
                });
                resolve();
            } catch (error) {
                gapiInitPromise = null;
                reject(error);
            }
        });
    }));

    return gapiInitPromise;
};

export const createTokenClient = (callback) => {
    return window.google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback,
    });
};

export const parseRecipeRows = (values = []) => {
    return values.map((value, index) => ({
        id: index,
        title: value[0],
        contributor: value[1],
        category: value[2],
        ingredients: value[3],
        directions: value[4],
    }));
};

export const fetchRecipes = async () => {
    await initializeGapiClient();
    const response = await window.gapi.client.sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: SHEET_RANGE,
    });
    const values = response.result?.values;
    if (!values || values.length === 0) {
        return [];
    }
    return parseRecipeRows(values);
};

export {SPREADSHEET_ID, SHEET_RANGE};