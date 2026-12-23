import React, {useState} from 'react'
import {Field, Form} from 'react-final-form'
import {useDispatch} from "react-redux";
import {setRecipe} from "../redux/recipeSlice";
import {SHEET_RANGE, SPREADSHEET_ID} from "../google/sheetsClient";

const makeRequest = async (values) => {
    const request = {
        spreadsheetId: SPREADSHEET_ID,
        range: SHEET_RANGE,
        valueInputOption: 'USER_ENTERED',
        insertDataOption: 'INSERT_ROWS',
        resource: {
            "majorDimension": "ROWS",
            "values": [[values.title, values.contributor, values.category, values.ingredients, values.directions]]
        },
    };

    window.gapi.client.sheets.spreadsheets.values.append(request)
        .then(() => {
            document.getElementById("clearButton").click();
        })
        .catch((err) => {
            if (err.status === 403) {
                alert("You exclusivley have read-only permissions.");
            } else {
                alert("The recipe could not be saved. Try again later");
            }
            throw new Error("no-save");
        });
}

const AddForm = props => {
    const [isSubmitting, setSubmitting] = useState(false);
    const dispatch = useDispatch();

    return (
        <Form
            onSubmit={async values => {
                setSubmitting(true);
                makeRequest(values).then(() => {
                    let newRecipe = {
                        title: values.title,
                        contributor: values.contributor,
                        category: values.category,
                        ingredients: values.ingredients,
                        directions: values.directions,
                    };
                    dispatch(setRecipe(newRecipe));
                }).catch(() => {
                    console.log("not a successful save");
                }).finally(() => {
                    setSubmitting(false);
                });
            }}
        >
            {({handleSubmit, pristine, form, submitting}) => (
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="recipe-title">Title</label>
                        <div>
                            <Field
                                id="recipe-title"
                                autoComplete="off"
                                name="title"
                                component="input"
                                type="text"
                                placeholder="Recipe Title"
                                required
                            />
                        </div>
                    </div>
                    <div className="field">
                        <label htmlFor="recipe-contributor">Contributor</label>
                        <div>
                            <Field
                                id="recipe-contributor"
                                autoComplete="off"
                                name="contributor"
                                required
                                component="input"
                                type="text"
                                placeholder="Your name here"
                            />
                        </div>
                    </div>
                    <div className="field">
                        <label htmlFor="recipe-category">Category</label>
                        <div>
                            <Field id="recipe-category" required name="category" component="select">
                                <option/>
                                <option value="Appetizers, Beverages">Appetizers, Beverages</option>
                                <option value="Soups, Salads">Soups, Salads</option>
                                <option value="Main Dishes">Main Dishes</option>
                                <option value="Side Dishes">Side Dishes</option>
                                <option value="Breads, Rolls">Breads, Rolls</option>
                                <option value="Desserts">Desserts</option>
                                <option value="Miscellaneous">Miscellaneous</option>
                            </Field>
                        </div>
                    </div>
                    <div className="field">
                        <label htmlFor="recipe-ingredients">Ingredients</label>
                        <div>
                            <Field id="recipe-ingredients" name="ingredients" component="textarea" required/>
                        </div>
                    </div>
                    <div className="field">
                        <label htmlFor="recipe-directions">Directions</label>
                        <div>
                            <Field id="recipe-directions" name="directions" component="textarea" required/>
                        </div>
                    </div>
                    <div className="buttonContainer">
                        <button
                            type="submit"
                            className="btn btn--primary"
                            disabled={pristine || submitting || isSubmitting}
                        >
                            Submit
                        </button>
                        <button
                            id="clearButton"
                            type="button"
                            className="btn btn--secondary"
                            onClick={form.reset}
                        >
                            Clear
                        </button>
                    </div>
                </form>
            )}
        </Form>
    )
}

export default AddForm;