import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router-dom';

/**
 * Keeps the device screen awake on /recipes* routes (e.g. while cooking).
 * Uses the Screen Wake Lock API where supported.
 */
const RecipesWakeLock = () => {
    const {pathname} = useLocation();
    const wakeLockRef = useRef(null);
    const onRecipesRoute = pathname === '/recipes' || pathname.startsWith('/recipes/');

    useEffect(() => {
        if (!onRecipesRoute || !('wakeLock' in navigator)) {
            return undefined;
        }

        let cancelled = false;

        const releaseLock = () => {
            const lock = wakeLockRef.current;
            wakeLockRef.current = null;
            if (lock) {
                lock.release().catch(() => {});
            }
        };

        const requestLock = async () => {
            if (cancelled || wakeLockRef.current || document.visibilityState !== 'visible') {
                return;
            }
            try {
                const lock = await navigator.wakeLock.request('screen');
                if (cancelled) {
                    lock.release().catch(() => {});
                    return;
                }
                wakeLockRef.current = lock;
                lock.addEventListener('release', () => {
                    if (wakeLockRef.current === lock) {
                        wakeLockRef.current = null;
                    }
                });
            } catch (error) {
                console.warn('Screen wake lock could not be acquired', error);
            }
        };

        requestLock();

        const onVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                requestLock();
            } else {
                releaseLock();
            }
        };

        document.addEventListener('visibilitychange', onVisibilityChange);

        return () => {
            cancelled = true;
            document.removeEventListener('visibilitychange', onVisibilityChange);
            releaseLock();
        };
    }, [onRecipesRoute]);

    return null;
};

export default RecipesWakeLock;