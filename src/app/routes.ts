import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { UploadDashboard } from "./pages/UploadDashboard";
import { Result } from "./pages/Result";
import { Report } from "./pages/Report";
import { FactCheck } from "./pages/FactCheck";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/upload",
    Component: UploadDashboard,
  },
  {
    path: "/result",
    Component: Result,
  },
  {
    path: "/report",
    Component: Report,
  },
  {
    path: "/fact-check",
    Component: FactCheck,
  },
]);
