import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "./Footer";
import useAuthSession from "../../features/auth/hooks/useAuthSession";

const AppLayout = () => {
  useAuthSession();

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0c0e] text-[#f4f4f5] antialiased selection:bg-[#e85d3f]/30 selection:text-[#f4f4f5]">
      <Header />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
