import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './AppLayout';
import SigninupPage from '../pages/SigninupPage';
import Home from '../pages/Home';
import AiAssistantPage from './FlickoraGpt/AiAssistantPage';

const appRouter = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { path: '/', element: <SigninupPage /> },
        { path: '/Home', element: <Home /> },
        {path: '/AiAssistant', element: <AiAssistantPage />}
      ],
    },
  ]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;
