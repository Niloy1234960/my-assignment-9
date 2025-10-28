import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "../Pages/Home";
import Products from "../Pages/Products";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";
import ProductDetails from "../Pages/ProductDetails";
// import ProductDetailsError from "../Pages/ProductDetailsError";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <h1>loading...</h1>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        
      },
      {
        path: "/Products",
        element: <Products></Products>,
      },
      {
        path: "/wishlist",
        element: <Wishlist></Wishlist>,
      },
      {
        path: "/product/:id",
        element: <ProductDetails></ProductDetails>
       
      }
    ],
  },

//   {
//     path: '*',
//     element: <ErrorPage></ErrorPage>,
//   }
]);
export default router;
