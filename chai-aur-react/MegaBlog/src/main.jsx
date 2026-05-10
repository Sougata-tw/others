import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from 'react-router-dom';


import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import store from '../src/store/store.js'
import {AuthLayout,Login,SignUp} from './components/index.js'
const router = createBrowserRouter([
  {
    path:'/',
    element:<App />,
    children:[
      {
        path:'/',
        element:<Home />
      },
      {
        path:'/login',
        element:(
          <AuthLayout>
            <Login />
          </AuthLayout>
        )
      },
      {
        path:'/signip',
        element:(
          <AuthLayout>
            <SignUp />
          </AuthLayout>
        )
      },
      {
        path:'/all-posts',
        element:(
          <AuthLayout>
            <SignUp />
          </AuthLayout>
        )
      }
    ]

  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
