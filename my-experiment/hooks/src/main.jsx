import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter} from 'react-router';
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import HookState from './pages/HookState.jsx';
import HookEffect from './pages/Hookeffect.jsx';
import HookRef from './pages/HookRef.jsx';
import HookCallback from './pages/HookCallback.jsx';
import HookMemo from './pages/HookMemo.jsx';
import Dashboard from './pages/Dashboard.jsx';
const router = createBrowserRouter([
  {
    path:'/',
    element:(
      <App />
    ),
    children:[
      {
        path:'/',
        element:(
          <Dashboard />
        )
      },
      {
        path:'/state',
        element:(
          <HookState />
        )
      },
      {
        path:'/effect',
        element:(
          <HookEffect />
        )
      },
      {
        path:'/ref',
        element:(
          <HookRef />
        )
      },
      {
        path:'/callback',
        element:(
          <HookCallback />
        )
      },
      {
        path:'/memo',
        element:(
          <HookMemo />
        )
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <RouterProvider router={router} />
  // </StrictMode>,
)
