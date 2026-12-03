import React from "react";

const AuthFormFields = ({
  t,
  authMode,
  isLoading,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  refName,
  refEmail,
  refPassword,
  onSubmit,
  onForgotPassword,
}) => (
  <form onSubmit={onSubmit} className="flex flex-col gap-4">
    {authMode === "Sign Up" && (
      <div>
        <label
          htmlFor="username"
          className="block text-xs font-medium text-[#cbd5e1] mb-1.5"
        >
          {t.usernameLabel}
        </label>
        <input
          id="username"
          type="text"
          ref={refName}
          placeholder={t.usernamePlaceholder}
          required
          autoComplete="username"
          disabled={isLoading}
          className="w-full px-3.5 py-2.5 bg-[#0b0e14] border border-[#1e2430] rounded-md text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-[#0ea5e9] transition-colors disabled:opacity-50"
        />
      </div>
    )}

    <div>
      <label
        htmlFor="email"
        className="block text-xs font-medium text-[#cbd5e1] mb-1.5"
      >
        {t.emailLabel}
      </label>
      <input
        id="email"
        type="email"
        ref={refEmail}
        placeholder={t.emailPlaceholder}
        required
        autoComplete="email"
        disabled={isLoading}
        className="w-full px-3.5 py-2.5 bg-[#0b0e14] border border-[#1e2430] rounded-md text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-[#0ea5e9] transition-colors disabled:opacity-50"
      />
    </div>

    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label
          htmlFor="password"
          className="block text-xs font-medium text-[#cbd5e1]"
        >
          {t.passwordLabel}
        </label>
        {authMode === "Sign In" && (
          <button
            type="button"
            onClick={onForgotPassword}
            disabled={isLoading}
            className="text-xs text-[#94a3b8] hover:text-[#38bdf8] transition-colors cursor-pointer"
          >
            {t.forgotPassword}
          </button>
        )}
      </div>
      <div className="relative">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          ref={refPassword}
          placeholder="••••••••"
          required
          autoComplete={
            authMode === "Sign Up" ? "new-password" : "current-password"
          }
          disabled={isLoading}
          className="w-full pl-3.5 pr-10 py-2.5 bg-[#0b0e14] border border-[#1e2430] rounded-md text-sm text-[#f1f5f9] placeholder-[#64748b] focus:outline-none focus:border-[#0ea5e9] transition-colors disabled:opacity-50"
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200 transition-colors"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          )}
        </button>
      </div>
    </div>

    <div className="flex items-center gap-2 pt-1">
      <input
        id="remember-me"
        type="checkbox"
        checked={rememberMe}
        onChange={(e) => setRememberMe(e.target.checked)}
        disabled={isLoading}
        className="w-4 h-4 rounded bg-[#0b0e14] border-[#1e2430] text-[#0ea5e9] focus:ring-[#0ea5e9]/30 accent-[#0ea5e9] cursor-pointer"
      />
      <label
        htmlFor="remember-me"
        className="text-xs text-[#94a3b8] select-none cursor-pointer"
      >
        {t.rememberMe}
      </label>
    </div>

    <button
      type="submit"
      disabled={isLoading}
      className="w-full mt-2 py-3 px-4 bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] hover:from-[#38bdf8] hover:to-[#0ea5e9] text-white text-sm font-semibold rounded-md transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_16px_rgba(2,132,199,0.3)]"
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin h-4 w-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          <span>{t.processing}</span>
        </>
      ) : (
        <span>{authMode === "Sign Up" ? t.signUp : t.signIn}</span>
      )}
    </button>
  </form>
);

export default AuthFormFields;
