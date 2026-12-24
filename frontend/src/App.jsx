import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import OnboardingPage from "./pages/OnboardingPage";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import GrokPage from "./pages/GrokPage";
import BookmarksPage from "./pages/BookmarksPage";
import NotificationsPage from "./pages/NotificationsPage";
import ThreadPage from "./pages/ThreadPage";
import ExplorePage from "./pages/ExplorePage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    if (path === "/auth") document.title = "X. It’s what’s happening / X";
    else if (path === "/onboarding") document.title = "Set up your profile / X";
    else if (path === "/") document.title = "Home / X";
    else if (path === "/explore") document.title = "Explore / X";
    else if (path === "/notifications") document.title = "Notifications / X";
    else if (path === "/grok") document.title = "Grok / X";
    else if (path === "/bookmarks") document.title = "Bookmarks / X";
    else if (path.startsWith("/post/")) document.title = "Post / X";
    else if (path.startsWith("/profile/")) {
      document.title = "@" + path.slice(9) + " / X";
    } else {
      document.title = "X. It’s what’s happening / X";
    }
  }, [location.pathname]);

  return (
    <AuthProvider>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute requireOnboarded={false}>
              {" "}
              <OnboardingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                {" "}
                <HomePage />{" "}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookmarks"
          element={
            <ProtectedRoute>
              <Layout>
                {" "}
                <BookmarksPage />{" "}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Layout>
                {" "}
                <NotificationsPage />{" "}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/grok"
          element={
            <ProtectedRoute>
              <Layout>
                {" "}
                <GrokPage />{" "}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <Layout>
                {" "}
                <ExplorePage />{" "}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/post/:id"
          element={
            <ProtectedRoute>
              <Layout>
                {" "}
                <ThreadPage />{" "}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/:handle"
          element={
            <ProtectedRoute>
              <Layout>
                <ProfilePage/>
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
