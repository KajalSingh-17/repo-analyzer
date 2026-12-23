import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Body from './components/Body.jsx'
import Compare from './components/Compare.jsx'
import Error from './components/Error.jsx'
import Navbar from './components/Navbar.jsx'
import Repo from './components/Repo.jsx'
import Settings from './components/Settings.jsx'
import User from './components/User.jsx'
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';

const router = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {
        index:true,
        element:<Body/>
      },{
        path:'/user/:username',
        element:<User/>
      },{
        path:'/repo/:owner/:reponame',
        element:<Repo/>
      },{
        path:'/compare',
        element:<Compare/>
      },{
        path:'/settings',
        element:<Settings/>
      }
    ],

    errorElement:<Error/>
    
  }
])


createRoot(document.getElementById('root')).render(
  <MantineProvider>
    <RouterProvider router={router} />
  </MantineProvider>
);