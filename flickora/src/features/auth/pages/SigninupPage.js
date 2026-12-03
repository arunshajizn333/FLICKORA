import React from "react";
import lang from "../../../utils/languageConstants";
import useAuthForm from "../hooks/useAuthForm";
import AuthAlerts from "../components/AuthAlerts";
import AuthFormFields from "../components/AuthFormFields";

const SigninupPage = () => {
  const t = lang.en.auth;
  const {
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
  } = useAuthForm();

  return (
    <div className="relative min-h-[calc(100vh-76px)] w-full flex items-center justify-center bg-[#0b0e14] px-4 py-12 sm:py-16">
      <div className="relative z-10 w-full max-w-[420px] bg-[#131720] border border-[#1e2430] rounded-xl p-5 sm:p-8 shadow-2xl">
        <div className="mb-7">
          <h1 className="font-semibold text-3xl sm:text-4xl text-[#f1f5f9] tracking-normal">
            {authMode === "Sign Up" ? t.createAccountTitle : t.signInTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#94a3b8] mt-1.5">
            {authMode === "Sign Up" ? t.signUpSubtitle : t.signInSubtitle}
          </p>
        </div>

        <AuthAlerts errMsg={errMsg} successMsg={successMsg} />

        <AuthFormFields
          t={t}
          authMode={authMode}
          isLoading={isLoading}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          rememberMe={rememberMe}
          setRememberMe={setRememberMe}
          refName={refName}
          refEmail={refEmail}
          refPassword={refPassword}
          onSubmit={authenticateForm}
          onForgotPassword={handleForgotPassword}
        />

        <div className="relative flex items-center justify-center my-5">
          <div className="border-t border-[#1e2430] w-full" />
          <span className="bg-[#131720] px-3 text-[11px] uppercase tracking-wider text-[#64748b] font-medium">
            {t.or}
          </span>
          <div className="border-t border-[#1e2430] w-full" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="w-full py-2.5 px-4 bg-[#0b0e14] hover:bg-[#1a202c] border border-[#1e2430] rounded-md text-sm font-medium text-[#f1f5f9] transition-colors flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>{t.continueWithGoogle}</span>
        </button>

        <p className="text-xs text-[#94a3b8] text-center mt-6">
          {authMode === "Sign Up" ? t.alreadyHaveAccount : t.newToFlickora}{" "}
          <button
            type="button"
            onClick={toggleAuthMode}
            disabled={isLoading}
            className="text-[#f1f5f9] hover:text-[#38bdf8] hover:underline font-semibold ml-1 cursor-pointer transition-colors"
          >
            {authMode === "Sign Up" ? t.signInNow : t.signUpNow}
          </button>
        </p>
      </div>
    </div>
  );
};

export default SigninupPage;
