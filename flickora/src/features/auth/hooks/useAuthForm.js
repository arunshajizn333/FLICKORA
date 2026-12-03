import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import validate from "../utils/validate";
import { addUser } from "../state/userSlice";
import {
  mapAuthError,
  requestPasswordReset,
  signInOrUpWithEmail,
  signInWithGoogleProvider,
} from "../services/authService";

const useAuthForm = () => {
  const dispatch = useDispatch();
  const [authMode, setAuthMode] = useState("Sign In");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const refName = useRef(null);
  const refEmail = useRef(null);
  const refPassword = useRef(null);

  const toggleAuthMode = () => {
    setErrMsg("");
    setSuccessMsg("");
    setAuthMode((prev) => (prev === "Sign In" ? "Sign Up" : "Sign In"));
  };

  const authenticateForm = async (event) => {
    event.preventDefault();
    setErrMsg("");
    setSuccessMsg("");

    const username = refName.current?.value.trim() || "";
    const email = refEmail.current?.value.trim() || "";
    const password = refPassword.current?.value || "";

    const validationError = validate(authMode, username, email, password);
    if (validationError) {
      setErrMsg(validationError);
      return;
    }

    setIsLoading(true);
    try {
      const createdUser = await signInOrUpWithEmail({
        authMode,
        username,
        email,
        password,
        rememberMe,
      });
      if (createdUser) {
        dispatch(addUser(createdUser));
      }
    } catch (error) {
      setErrMsg(mapAuthError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrMsg("");
    setSuccessMsg("");
    setIsLoading(true);

    try {
      const user = await signInWithGoogleProvider(rememberMe);
      dispatch(addUser(user));
    } catch (error) {
      const msg = mapAuthError(error);
      if (msg) setErrMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const email = refEmail.current?.value.trim();
    if (!email) {
      setErrMsg("Please enter your email address in the field above first.");
      return;
    }

    setErrMsg("");
    setSuccessMsg("");
    setIsLoading(true);

    try {
      await requestPasswordReset(email);
      setSuccessMsg(
        "If an account exists for that email, a password reset link has been sent."
      );
    } catch (error) {
      if (error?.code === "auth/invalid-email") {
        setErrMsg(mapAuthError(error));
      } else {
        setSuccessMsg(
          "If an account exists for that email, a password reset link has been sent."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    authMode,
    errMsg,
    successMsg,
    isLoading,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    refName,
    refEmail,
    refPassword,
    toggleAuthMode,
    authenticateForm,
    handleGoogleSignIn,
    handleForgotPassword,
  };
};

export default useAuthForm;
