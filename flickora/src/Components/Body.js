import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './AppLayout';
import SigninupPage from '../pages/SigninupPage';
import Home from '../pages/Home';
import AiAssistantPage from './FlickoraGpt/AiAssistantPage';
import MoviePage from '../pages/MoviePage';

const appRouter = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { path: '/', element: <SigninupPage /> },
        { path: '/Home', element: <Home /> },
        {path: '/AiAssistant', element: <AiAssistantPage />},
        {path :"/MovieDetails/:id", element: <MoviePage />},
      ],
    },
  ]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;
