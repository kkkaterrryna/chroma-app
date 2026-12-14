import { Navigate, createBrowserRouter } from "react-router";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import AppLayout from "@/app/AppLayout";
import Library from "@/app/pages/Library";
import AssetDetail from "@/app/pages/AssetDetail";
import Approvals from "@/app/pages/Approvals";
import Portals from "@/app/pages/Portals";
import Dashboard from "@/app/pages/Dashboard";
import Collections from "@/app/pages/Collections";
import Board from "@/app/pages/Board";
import Projects from "@/app/pages/Projects";
import Templates from "@/app/pages/Templates";

// Vite's BASE_URL ends with "/"; the router wants it without (and "/" at the root).
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

export const router = createBrowserRouter(
  [
    { path: "/", Component: Home },
    {
      path: "/app",
      Component: AppLayout,
      children: [
        { index: true, element: <Navigate to="dashboard" replace /> },
        { path: "dashboard", Component: Dashboard },
        { path: "library", Component: Library },
        { path: "library/:assetId", Component: AssetDetail },
        { path: "collections", Component: Collections },
        { path: "collections/:collectionId", Component: Board },
        { path: "projects", Component: Projects },
        { path: "approvals", Component: Approvals },
        { path: "portals", Component: Portals },
        { path: "templates", Component: Templates },
        { path: "*", Component: NotFound },
      ],
    },
    { path: "*", Component: NotFound },
  ],
  { basename },
);
