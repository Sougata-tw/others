import React,{ StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Pages/Home.jsx'
// import Contact from './Pages/Contact.jsx'
const Product = React.lazy(()=>import('./Pages/Product.jsx'));
const Contact = React.lazy(()=> import('./Pages/Contact.jsx'))
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
const router = createBrowserRouter([
  {
    path:'/',
    element:(<App/>),
    children:[
      {
        index:true,
        element: <Home />
      },
      {
        path:'product',
        element: <Product />
      }
    ]
  },
  {
    path:'/contact',
    element: <App />,
    children:[
      {
        index:true,
        element:<Contact />
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <RouterProvider router={router}/>
  // </StrictMode>,
)
