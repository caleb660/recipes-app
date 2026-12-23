import {NavLink} from 'react-router-dom';
import React from 'react';
import {useSelector} from "react-redux";

const navLinkClass = ({isActive}) =>
    isActive ? 'nav-bar__link nav-bar__link--active' : 'nav-bar__link';

const Toolbar = () => {
    let isAuthenticated = useSelector((state) => state.recipes.isAuthenticated);

    return (
        <header className="site-header" id="myNavbar">
            <nav className="nav-bar" aria-label="Main">
                <NavLink to="/" end className={navLinkClass}>
                    Home
                </NavLink>
                <NavLink to="/recipes" end className={navLinkClass}>
                    All recipes
                </NavLink>
                <NavLink to="/recipes/add" end className={navLinkClass}>
                    Add a recipe
                </NavLink>
                <NavLink to="/login" end className={navLinkClass}>
                    {isAuthenticated ? 'Logout' : 'Login'}
                </NavLink>
            </nav>
        </header>
    );
}

export default Toolbar;