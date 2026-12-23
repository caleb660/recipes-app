import {useNavigate, useSearchParams} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {useEffect, useState} from "react";
import Toolbar from "./toolbar";
import {
    createTokenClient,
    initializeGapiClient,
    waitForGis,
} from "../google/sheetsClient";
import {setAuthenticated} from "../redux/recipeSlice";

const LoginPage = () => {
    const navigate = useNavigate();
    let [searchParams] = useSearchParams();
    const isAuthenticated = useSelector((state) => state.recipes.isAuthenticated);
    const [isGAPIInited, setGAPIInited] = useState(false);
    const [isGISInited, setGISInited] = useState(false);
    const [tokenClient, setTokenClient] = useState(undefined);
    const dispatch = useDispatch();

    useEffect(() => {
        let cancelled = false;

        initializeGapiClient()
            .then(() => {
                if (!cancelled) {
                    setGAPIInited(true);
                }
            })
            .catch((error) => {
                console.error('Failed to initialize Google API client', error);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        if (!isGAPIInited || isGISInited) {
            return;
        }

        let cancelled = false;
        waitForGis().then(() => {
            if (cancelled) {
                return;
            }
            const token = createTokenClient('');
            setTokenClient(token);
            setGISInited(true);
        });

        return () => {
            cancelled = true;
        };
    }, [isGAPIInited, isGISInited]);

    /**
     * Sign in the user upon button click. Required only for adding recipes.
     */
    const logIn = () => {
        let token = tokenClient;
        token.callback = async (resp) => {
            if (resp.error !== undefined) {
                console.log("welp this blew up");
                throw (resp);
            }
            dispatch(setAuthenticated(true));
            navigateToIntendedPage();
        };

        if (window.gapi.client.getToken() === null) {
            // Prompt the user to select a Google Account and ask for consent to share their data
            // when establishing a new session.
            token.requestAccessToken({prompt: 'consent'});
        } else {
            // Skip display of account chooser and consent dialog for an existing session.
            token.requestAccessToken({prompt: ''});
        }
    }

    /**
     * Sign out the user upon button click.
     */
    const logOut = () => {
        const token = window.gapi.client.getToken();
        if (token !== null) {
            window.google.accounts.oauth2.revoke(token.access_token);
            window.gapi.client.setToken('');
        }
        dispatch(setAuthenticated(false));
    };

    const navigateToIntendedPage = () => {
        const pathName = searchParams.get("pathName");
        const navigatePath = "/recipes" + (pathName ? "/" + pathName : "");
        navigate(navigatePath);
    }

    return (
        <div>
            <Toolbar/>
            <main className="page page--narrow center">
                <h1>Authenticate with Google</h1>
                <p className="login-page__intro">
                    Sign in is only required when adding a recipe.
                </p>
                {isGAPIInited && isGISInited ? (
                    <div>
                        {isAuthenticated ? (
                            <button type="button" className="loginButton" onClick={logOut}>Logout</button>
                        ) : (
                            <button type="button" className="loginButton" onClick={logIn}>Login</button>
                        )}
                    </div>
                ) : (
                    <div className="loading-state">
                        <div className="loader" role="status" aria-label="Loading sign-in"/>
                    </div>
                )}
            </main>
        </div>
    );
};

export default LoginPage;
