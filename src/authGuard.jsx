// simple auth guard - place this in src/authGuard.js or inline in your Dashboard file
import { auth } from "./firebase";

/**
 * Returns true if user is signed in. If not, optionally navigate the user to login or open modal.
 * Example usage:
 * if (!ensureSignedIn(navigate)) return;
 */
export function ensureSignedIn(navigate, options = {}) {
  // options: { openLoginInsteadOfNavigate: true }
    if (auth.currentUser) return true;

    if (options.openLoginInsteadOfNavigate) {
        // you could open a modal here - fallback to navigate
        navigate("/");
    } else {
        // navigate to login page
        navigate("/");
    }
    return false;
}
