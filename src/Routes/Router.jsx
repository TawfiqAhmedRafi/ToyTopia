import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Page/Home";
import CategoryToys from "../Page/CategoryToys";
import Loading from "../Page/Loading";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children:[
        {
        path : "",
        element : <Home></Home>
        },
        {
            path : "/category/:id",
            element :<CategoryToys></CategoryToys>,
            loader: ()=> fetch("/toys.json"),
            hydrateFallbackElement : <Loading></Loading>
        }
    ]
  },
]);
export default router