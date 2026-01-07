import { createBrowserRouter, type RouteObject } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Base from "../pages/Base";
import Order from "../pages/Order";
import Toppings from "../pages/Toppings";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/base', element: <Base /> },
      { path: '/order', element: <Order /> },
      { path: '/toppings', element: <Toppings /> },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;