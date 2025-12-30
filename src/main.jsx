import { StrictMode, Suspense } from 'react'
import './index.css'
import { createRoot } from 'react-dom/client';
import App from './App.jsx'
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Mobiles from './Components/Mobiles/Mobiles.jsx';
import Laptops from './Components/Laptops/Laptops.jsx';
import Users from './Components/Users/Users.jsx';
import Users2 from '../Users2/Users2.jsx';
import UserDetails from './Components/UserDetails/UserDetails.jsx';

const usersPromise = fetch("https://jsonplaceholder.typicode.com/users").
then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [{
      index: true,Component: Home},
      {path: "mobiles", Component: Mobiles},
      {path: "laptops", Component: Laptops},
      {path: "app", Component: App},
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users
      },
      {
        path: "users2",
        element: <Suspense fallback ={<h1>Loding..</h1>}>
          <Users2 usersPromise = {usersPromise}></Users2>
        </Suspense>
      },
      {
        path:"users/:userId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails
      }
    ]
  },
  {
    path: "*",
    element: <h1>The page is not Found: 404 status</h1>
    
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
