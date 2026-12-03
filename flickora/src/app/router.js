import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import RouteErrorBoundary from "./errors/RouteErrorBoundary";
import PageLoader from "../shared/components/PageLoader";
import SigninupPage from "../features/auth/pages/SigninupPage";

const Home = lazy(() => import("../features/home/pages/HomePage"));
const TrendingPage = lazy(() =>
  import("../features/trending/pages/TrendingPage")
);
const WatchProvidersPage = lazy(() =>
  import("../features/providers/pages/WatchProvidersPage")
);
const ProfilePage = lazy(() =>
  import("../features/profile/pages/ProfilePage")
);
const AiAssistantPage = lazy(() =>
  import("../features/recommendations/pages/AiAssistantPage")
);
const MoviePage = lazy(() =>
  import("../features/movies/pages/MovieDetailsPage")
);

const withSuspense = (element) => (
  <Suspense fallback={<PageLoader />}>{element}</Suspense>
);

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: "/", element: <SigninupPage /> },
      { path: "/Home", element: withSuspense(<Home />) },
      { path: "/Trending", element: withSuspense(<TrendingPage />) },
      { path: "/WatchProviders", element: withSuspense(<WatchProvidersPage />) },
      { path: "/Profile", element: withSuspense(<ProfilePage />) },
      {
        path: "/Watchlist",
        element: withSuspense(<ProfilePage focusWatchlist />),
      },
      { path: "/AiAssistant", element: withSuspense(<AiAssistantPage />) },
      { path: "/MovieDetails/:id", element: withSuspense(<MoviePage />) },
    ],
  },
]);

const AppRouter = () => <RouterProvider router={appRouter} />;

export default AppRouter;
