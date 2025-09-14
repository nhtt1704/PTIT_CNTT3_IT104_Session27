import { createBrowserRouter } from "react-router-dom";
import { Main } from "../components/Main";
import { Home } from "../components/Bai1/Home";
import { About } from "../components/Bai1/About";
import { Contact } from "../components/Bai1/Contact";
import { ProductList } from "../components/Bai2/ProductList";
import { ProductDetail } from "../components/Bai2/ProductDetail";
import { TaskList } from "../components/Bai3/TaskList";
import { TaskDetail } from "../components/Bai3/TaskDetail";
import { ProductListSearch } from "../components/Bai4/ProductListSearch";
import Posts from "../components/Bai5/Posts";

export const routers = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
  },
  {
    path: "/home1",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/products",
    element: <ProductList />,
  },
  {
    path: "/products/:id",
    element: <ProductDetail />,
  },
  {
    path: "/taskList",
    element: <TaskList />,
  },
  {
    path: "/task/:id",
    element: <TaskDetail />,
  },
  {
    path: "/products-search",
    element: <ProductListSearch />,
  },
  {
    path: "/blog/posts",
    element: <Posts />,
  },
  {
    path: "/blog/posts/:id",
    element: <Posts />,
  },
]);