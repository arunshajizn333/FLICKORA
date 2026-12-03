import React from "react";
import { useNavigate, useRouteError } from "react-router-dom";

const RouteErrorBoundary = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#0b0c0e] text-[#f4f4f5] px-4 text-center space-y-4">
      <div className="w-12 h-12 rounded-full bg-[#e85d3f]/15 border border-[#e85d3f]/40 flex items-center justify-center text-[#e85d3f] text-lg font-bold">
        !
      </div>
      <div className="space-y-1.5 max-w-md">
        <h1 className="font-semibold text-2xl sm:text-3xl text-white">
          Something went wrong
        </h1>
        <p className="text-xs sm:text-sm text-[#9ca3af]">
          {error?.message || "We couldn’t load this page. Please try again."}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-md bg-[#e85d3f] hover:bg-[#d94e31] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
        >
          Reload Page
        </button>
        <button
          type="button"
          onClick={() => navigate("/Home")}
          className="px-4 py-2 rounded-md bg-[#141518] hover:bg-[#1a1c20] border border-[#24262b] text-[#f4f4f5] text-xs sm:text-sm font-medium transition cursor-pointer"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};

export default RouteErrorBoundary;
