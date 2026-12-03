import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './AppLayout';
import SigninupPage from '../pages/SigninupPage';
import Home from '../pages/Home';
import AiAssistantPage from './FlickoraGpt/AiAssistantPage';
import MoviePage from '../pages/MoviePage';
import TrendingPage from '../pages/TrendingPage';
import WatchProvidersPage from '../pages/WatchProvidersPage';
import ProfilePage from '../pages/ProfilePage';

const appRouter = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { path: '/', element: <SigninupPage /> },
        { path: '/Home', element: <Home /> },
        { path: '/Trending', element: <TrendingPage /> },
        { path: '/WatchProviders', element: <WatchProvidersPage /> },
        { path: '/Profile', element: <ProfilePage /> },
        { path: '/Watchlist', element: <ProfilePage focusWatchlist /> },
        {path: '/AiAssistant', element: <AiAssistantPage />},
        {path :"/MovieDetails/:id", element: <MoviePage />},
      ],
    },
  ]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;
