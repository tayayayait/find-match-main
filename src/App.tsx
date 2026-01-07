import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CompanyListPage from "./pages/CompanyListPage";
import StudentSearchPage from "./pages/StudentSearchPage";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "@/context/AuthContext";
import { RequireRole } from "@/routes/RequireRole";
import AdminMembersPage from "./pages/admin/AdminMembersPage";
import AdminKeywordsPage from "./pages/admin/AdminKeywordsPage";
import AdminRequestsPage from "./pages/admin/AdminRequestsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route
              path="/companies"
              element={
                <RequireRole allow={["student"]}>
                  <CompanyListPage />
                </RequireRole>
              }
            />
            <Route
              path="/search"
              element={
                <RequireRole allow={["company"]}>
                  <StudentSearchPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/members"
              element={
                <RequireRole allow={["admin"]}>
                  <AdminMembersPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/keywords"
              element={
                <RequireRole allow={["admin"]}>
                  <AdminKeywordsPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/requests"
              element={
                <RequireRole allow={["admin"]}>
                  <AdminRequestsPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/*"
              element={
                <RequireRole allow={["admin"]}>
                  <NotFound />
                </RequireRole>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
