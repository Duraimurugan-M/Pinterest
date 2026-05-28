import { AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Loader from "../components/common/Loader";
import AppLayout from "../layouts/AppLayout";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";

const Home = lazy(() => import("../pages/Home"));
const Login = lazy(() => import("../pages/Login"));
const NotFound = lazy(() => import("../pages/NotFound"));
const PostDetails = lazy(() => import("../pages/PostDetails"));
const Profile = lazy(() => import("../pages/Profile"));
const Register = lazy(() => import("../pages/Register"));
const UploadPost = lazy(() => import("../pages/UploadPost"));

function ProtectedRoute({ children }) {
  const user = useAuthStore((state) => state.user);
  const hydrated = useAuthStore((state) => state.hydrated);
  if (!hydrated) return <Loader label="Checking session" />;
  return user ? children : <Navigate to="/login" replace />;
}

export default function AppRoutes() {
  const location = useLocation();
  const { setUser, clearUser } = useAuthStore();

  const meQuery = useQuery({
    queryKey: ["me"],
    queryFn: authService.me,
    retry: false,
  });

  useEffect(() => {
    if (meQuery.data) setUser(meQuery.data.user);
    if (meQuery.isError) clearUser();
  }, [meQuery.data, meQuery.isError, setUser, clearUser]);

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<Loader />}>
        <Routes location={location} key={location.pathname}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/upload" element={<ProtectedRoute><UploadPost /></ProtectedRoute>} />
            <Route path="/posts/:id" element={<PostDetails />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
