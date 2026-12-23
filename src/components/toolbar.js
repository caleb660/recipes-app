import {NavLink} from 'react-router-dom';
import React from 'react';
import {useSelector} from "react-redux";

const navLinkClass = ({isActive}) =>
    isActive ? 'nav-bar__link nav-bar__link--active' : 'nav-bar__link';

const isAllRecipesActive = ({pathname}) =>
    pathname === '/recipes'
    || (pathname.startsWith('/recipes/') && !pathname.startsWith('/recipes/add'));

const Toolbar = () => {
    let isAuthenticated = useSelector((state) => state.recipes.isAuthenticated);

    return (
        <header className="site-header" id="myNavbar">
            <nav className="nav-bar" aria-label="Main">
                <NavLink to="/" end className={navLinkClass}>
                    Home
                </NavLink>
                <NavLink
                    to="/recipes"
                    className={navLinkClass}
                    isActive={isAllRecipesActive}
                >
                    All recipes
                </NavLink>
                <NavLink to="/recipes/add" className={navLinkClass}>
                    Add a recipe
                </NavLink>
                <NavLink to="/login" className={navLinkClass}>
                    {isAuthenticated ? 'Logout' : 'Login'}
                </NavLink>
            </nav>
        </header>
    );
}

export default Toolbar;