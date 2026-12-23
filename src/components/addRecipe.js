import React from 'react';

import Toolbar from './toolbar';
import AddForm from './addForm';

const AddRecipe = () => {
    return (
        <div>
            <Toolbar/>
            <main className="page page--narrow">
                <h2>Add recipe</h2>
                <div className="addForm">
                    <div className="innerForm">
                        <AddForm/>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AddRecipe;
