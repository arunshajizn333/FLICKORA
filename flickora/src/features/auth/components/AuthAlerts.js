import React from "react";

const AuthAlerts = ({ errMsg, successMsg }) => (
  <>
    {errMsg && (
      <div
        role="alert"
        className="mb-5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-3.5 py-3 rounded-lg flex items-start gap-2.5"
      >
        <svg
          className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span className="leading-snug">{errMsg}</span>
      </div>
    )}

    {successMsg && (
      <div
        role="status"
        className="mb-5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-3.5 py-3 rounded-lg flex items-start gap-2.5"
      >
        <svg
          className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <span className="leading-snug">{successMsg}</span>
      </div>
    )}
  </>
);

export default AuthAlerts;
