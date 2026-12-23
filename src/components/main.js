import Toolbar from './toolbar';

const Main = () => {
    return (
        <div>
            <Toolbar/>
            <main className="page page--home" id="home">
                <h1 className="home-hero__title">Wright Family Recipes</h1>
                <img
                    src="recipe_cover.png"
                    alt="Recipe cover"
                    className="home-hero__image"
                    width="992"
                    height="1108"
                />
            </main>
        </div>
    );
};

export default Main;