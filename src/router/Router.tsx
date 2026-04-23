import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import routing from './Setup/routing'

const router = createBrowserRouter(routing)

export default function Router() {
  return <RouterProvider router={router} />
}