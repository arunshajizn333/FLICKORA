import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../../../shared/config/firebase";

const AUTH_ERROR_MESSAGES = {
  "auth/email-already-in-use":
    "An account with this email already exists. Please sign in.",
  "auth/weak-password": "Password should be at least 6 characters long.",
  "auth/invalid-credential": "Invalid email or password. Please try again.",
  "auth/wrong-password": "Invalid email or password. Please try again.",
  "auth/user-not-found": "Invalid email or password. Please try again.",
  "auth/invalid-email": "Please provide a valid email address.",
  "auth/too-many-requests":
    "Too many failed login attempts. Please reset your password or try again later.",
  "auth/popup-closed-by-user": "Google sign-in was canceled.",
};

export const mapAuthError = (error) => {
  if (!error) return "Authentication failed.";
  if (error.code === "auth/cancelled-popup-request") return "";
  return AUTH_ERROR_MESSAGES[error.code] || error.message || "Authentication failed.";
};

const applyAuthPersistence = (rememberMe) =>
  setPersistence(
    auth,
    rememberMe ? browserLocalPersistence : browserSessionPersistence
  );

export const signInOrUpWithEmail = async ({
  authMode,
  username,
  email,
  password,
  rememberMe,
}) => {
  await applyAuthPersistence(rememberMe);

  if (authMode === "Sign Up") {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: username });
    const currentUser = auth.currentUser;
    return {
      uid: currentUser.uid,
      email: currentUser.email,
      displayName: currentUser.displayName,
      photoURL: currentUser.photoURL,
    };
  }

  await signInWithEmailAndPassword(auth, email, password);
  return null;
};

export const signInWithGoogleProvider = async (rememberMe) => {
  await applyAuthPersistence(rememberMe);
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };
};

export const requestPasswordReset = (email) => sendPasswordResetEmail(auth, email);
