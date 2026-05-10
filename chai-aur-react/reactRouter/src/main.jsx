import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, Outlet, useParams} from 'react-router';
import {RouterProvider,} from 'react-router/dom';

import App from './App.jsx'
import DeclarativeRoute from './components/declarative/DeclarativeRoute.jsx';
import FrameworkRoute from './components/frameWork/FrameworkRoute.jsx';
import DataRoute, {DataChild} from './components/data/DataRoute.jsx';
const LayoutRoute = ()=>{
      return (
        <>
          <h1>Layout Route component</h1>
          <Outlet />
        </>
      );
}
const home = ()=><>Home</>;
const contact = ()=><>contact</>;
const authRouter = createBrowserRouter([
  // nested routes
  // {
  //   path:"/",
  //   Component:App,
  //   children:[
  //     {index:true,element:<h2>Index Route</h2>},
  //     {path:"home",element:<h2>Home Route</h2>},  
  //     {path:"collection",element:<h2>All Collection</h2>},  
  //     {path:"collection/:a",element:<h2>++All Collection A</h2>},  
  //     {path:"about",element:<h2>About Us</h2>},  
  //     {path:"contact",element:<h2>Contact Us</h2>},  
  //   ]

  // },

  // Layout Routes and loader example
  // [for this we can not directly use jsx, we have to create component and then can able to use that component]
  {
    Component: LayoutRoute,
    children:[
      { index: true, Component: home },
      { path: "contact", Component: contact },
      {path:"/product/:id",
        loader: ({params})=>{ return {id:params} },
        Component:()=>{
          const {id} = useParams();
          return <>Product Details :: {id}</>
        }
      }
    ]
  }

  
  // {
  //   path:"/data",
  //   Component:DataRoute,
  //   children:[
  //     {
  //       path:"child",
  //       Component: DataChild
  //     }
  //   ]
  // },
  // {
  //   path:"/declarative",
  //   Component:DeclarativeRoute
  // },
  // {
  //   path:"/framework",
  //   Component:FrameworkRoute
  // }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={authRouter}/>
    {/* <h1>Hello</h1> */}
  </StrictMode>,
)
