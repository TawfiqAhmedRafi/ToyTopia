import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Page/Home";
import CategoryToys from "../Page/CategoryToys";
import Loading from "../Page/Loading";
import ToyDetails from "../Page/ToyDetails";
import Login from "../Page/Login";
import Register from "../Page/Register";
import AuthLayout from "../Layouts/AuthLayout";
import PrivateRoute from "../Provider/PrivateRoute";
import Profile from "../Page/Profile";

import ErrorPage from "../Page/ErrorPage";
import ForgetPass from "../Page/ForgetPass";
import Wishlist from "../Page/Wishlist";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "",
        element: <Home></Home>,
      },
      {
        path: "/category/:id",
        element: <CategoryToys></CategoryToys>,
        loader: () => fetch("/toys.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
    ],
  },
  {
    path: "/toy-details/:id",
    element: (
      <PrivateRoute>
        <ToyDetails></ToyDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("/toys.json"),
    hydrateFallbackElement: <Loading></Loading>,
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
      {
        path : "/auth/forgetpass",
        element : <ForgetPass></ForgetPass>
      }
    ],
  },
  {
    path: "/profile",
    element: (
      <PrivateRoute>
        <Profile></Profile>
      </PrivateRoute>
    ),
  },
  {
    path : "/wishlist",
    element :(
      <PrivateRoute>
        <Wishlist></Wishlist>
      </PrivateRoute>
    )
  },
  {
    path : "/*",
    element : <ErrorPage></ErrorPage>
  }
]);
export default router;
