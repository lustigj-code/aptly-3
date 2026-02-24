import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Layout } from "./components/layout/Layout"
import { HomePage } from "./pages/HomePage"
import { CourseDetailPage } from "./pages/CourseDetailPage"
import { ServiceDetailPage } from "./pages/ServiceDetailPage"
import { ContactPage } from "./pages/ContactPage"
import { BlogPage } from "./pages/BlogPage"
import { NotFoundPage } from "./pages/NotFoundPage"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "students/:slug",
        element: <CourseDetailPage />,
      },
      {
        path: "organizations/:slug",
        element: <ServiceDetailPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "blog",
        element: <BlogPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
