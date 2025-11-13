import { createBrowserRouter } from "react-router";
import ElevateLayOut from "../ElevateLayOut/ElevateLayOut";
import About from "../../Pages/About/About";
import Service from "../../Pages/Service/MyCollection";
import Home from "../../Pages/Home/Home";
import SignIn from "../../AuthPage/SignIn/SignIn";
import SignUp from "../../AuthPage/SignUp/SignUp";
import AuthLayOut from "../../Auth/AuthLayOut";
import Profile from "../../Pages/Profile/Profile";

import Movies from "../../Pages/Products/Movies";
import AddMovie from "../../Pages/AddMovie/AddMovie";
import MovieDetails from "../../Pages/ProductDetails/MovieDetails";
import MyCollection from "../../Pages/Service/MyCollection";
import MyWatchlist from "../../Pages/MyWatchlist/MyWatchlist";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ElevateLayOut></ElevateLayOut>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/myCollection",
        element: <MyCollection></MyCollection>,
      },

      {
        path: "/profile",
        element: <Profile></Profile>,
      },
      {
        path: "/Movies",
        loader: () => fetch("http://localhost:3000/movie"),
        element: <Movies></Movies>,
      },
      {
        path: "/movies/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/movie/${params.id}`),

        element: <MovieDetails></MovieDetails>,
      },
      {
        path: "/addMovie",
        element: <AddMovie></AddMovie>,
      },
      {
        path:'/watchList',
        element:<MyWatchlist></MyWatchlist>
      }
    ],
  },
  {
    path: "/auth",
    element: <AuthLayOut></AuthLayOut>,
    children: [
      {
        path: "/auth/signIn",
        element: <SignIn></SignIn>,
      },
      {
        path: "/auth/signUp",
        element: <SignUp></SignUp>,
      },
    ],
  },
]);
