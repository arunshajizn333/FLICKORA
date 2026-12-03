import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../../shared/config/firebase";
import { addUser, removeUser } from "../state/userSlice";
import {
  clearWatchlist,
  fetchWatchlist,
} from "../../watchlist/state/watchlistSlice";
import { clearAiState } from "../../recommendations/state/aiSlice";

/**
 * Keeps Redux auth state, Firestore user profile photo, route protection,
 * and user-scoped slices in sync with Firebase Auth.
 */
const useAuthSession = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((store) => store.user);
  const uid = user?.uid;

  // Subscribe to Firebase Auth state once
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const { uid: userId, email, displayName, photoURL } = firebaseUser;
        let resolvedPhotoURL = photoURL;

        try {
          const profileSnap = await getDoc(doc(db, "users", userId));
          if (profileSnap.exists() && profileSnap.data()?.photoURL) {
            resolvedPhotoURL = profileSnap.data().photoURL;
          }
        } catch (err) {
          console.error("Failed to load user profile:", err);
        }

        // Ignore stale profile read if session changed while awaiting Firestore
        if (auth.currentUser?.uid !== userId) return;

        dispatch(
          addUser({
            uid: userId,
            email,
            displayName,
            photoURL: resolvedPhotoURL,
          })
        );
      } else {
        dispatch(removeUser());
        dispatch(clearWatchlist());
        dispatch(clearAiState());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  // Enforce route access separately from auth subscription
  useEffect(() => {
    if (uid && location.pathname === "/") {
      navigate("/Home");
    } else if (user === null && auth.currentUser === null && location.pathname !== "/") {
      navigate("/");
    }
  }, [uid, user, location.pathname, navigate]);

  // Load watchlist whenever active UID changes
  useEffect(() => {
    if (uid) {
      dispatch(fetchWatchlist(uid));
    } else {
      dispatch(clearWatchlist());
    }
  }, [dispatch, uid]);
};

export default useAuthSession;
