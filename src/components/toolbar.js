import {Link} from 'react-router-dom';
import React from 'react';
import {useSelector} from "react-redux";

const Toolbar = () => {
    let isAuthenticated = useSelector((state) => state.recipes.isAuthenticated);

    return (
        <header className="site-header" id="myNavbar">
            <nav className="nav-bar" aria-label="Main">
                <Link to="/" className="nav-bar__link">Home</Link>
                <Link to="/recipes" className="nav-bar__link">All recipes</Link>
                <Link to="/recipes/add" className="nav-bar__link">Add a recipe</Link>
                <Link to="/login" className="nav-bar__link">
                    {isAuthenticated ? 'Logout' : 'Login'}
                </Link>
            </nav>
        </header>
    );
}

export default Toolbar;