import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
import Todos from './features/fetchingData/ui/Todos.tsx'
import CreatePost from './features/posts/ui/CreatePost.tsx'

const queryClient : QueryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path : '/',
    element : <App/>
  },
   {
    path : '/todos',
    element : 
    <QueryClientProvider client={queryClient}>
     <Todos/>
  </QueryClientProvider>
  },
   {
    path : '/create/post',
    element : 
    <QueryClientProvider client={queryClient}>
     <CreatePost/>
  </QueryClientProvider>
  },

])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}>
  
  </RouterProvider>
  
   
  ,
)
