import { UsersPage } from "@/pages";
import { MainLayout } from "@/widgets";
import { createBrowserRouter } from "react-router";

const routes = [
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        id: 'users-page',
        Component: UsersPage
      }
    ]
  }
]

const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL.replace(/\/$/, ''),
})

export default router