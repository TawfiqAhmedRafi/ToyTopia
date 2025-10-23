import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Page/Home";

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
            element :<p>siu</p>
        }
    ]
  },
]);
export default router