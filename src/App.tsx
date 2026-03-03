import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DynamicPage from "./pages/DynamicPage";
import AdminLogin from "./pages/AdminLogin";
import ResetPassword from "./pages/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/admin/AdminLayout";
import CookieBanner from "./components/CookieBanner";
import Dashboard from "./pages/admin/Dashboard";
import SettingsPage from "./pages/admin/SettingsPage";
import HeaderEditor from "./pages/admin/HeaderEditor";
import FooterEditor from "./pages/admin/FooterEditor";
import PageList from "./pages/admin/PageList";
import PageEditor from "./pages/admin/PageEditor";
import FormsPage from "./pages/admin/FormsPage";
import { useSiteSettings } from "./hooks/useSiteSettings";

const queryClient = new QueryClient();

const FaviconUpdater = () => {
  const { data: settings } = useSiteSettings();
  useEffect(() => {
    if (settings?.favicon_url) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = settings.favicon_url;
    }
  }, [settings?.favicon_url]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <FaviconUpdater />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="header" element={<HeaderEditor />} />
            <Route path="footer" element={<FooterEditor />} />
            <Route path="pages" element={<PageList />} />
            <Route path="pages/:id" element={<PageEditor />} />
            <Route path="forms" element={<FormsPage />} />
          </Route>
          <Route path="/:slug" element={<DynamicPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
