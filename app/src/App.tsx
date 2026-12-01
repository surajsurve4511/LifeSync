import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppLayout } from "@/components/layout/AppLayout";

// Auth pages (public)
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import OnboardingPage from "./pages/OnboardingPage";

// App pages (protected)
import Dashboard from "./pages/Dashboard";
import RelationshipPage from "./pages/RelationshipPage";
import HouseholdPage from "./pages/HouseholdPage";
import FinancesPage from "./pages/FinancesPage";
import FamilyPage from "./pages/FamilyPage";
import HealthPage from "./pages/HealthPage";
import CareerPage from "./pages/CareerPage";
import FuturePage from "./pages/FuturePage";
import SocialPage from "./pages/SocialPage";
import AIAssistantPage from "./pages/AIAssistantPage";
import SettingsPage from "./pages/SettingsPage";
import LifeTimelinePage from "./pages/LifeTimelinePage";
import EmergencyVaultPage from "./pages/EmergencyVaultPage";
import CoupleGoalsPage from "./pages/CoupleGoalsPage";
import DocumentsVaultPage from "./pages/DocumentsVaultPage";
import AcademyPage from "./pages/AcademyPage";
import WellbeingCheckInPage from "./pages/WellbeingCheckInPage";
import ActivityFeedPage from "./pages/ActivityFeedPage";
import PetsPage from "./pages/PetsPage";
import VehiclesPage from "./pages/VehiclesPage";
import HabitTrackerPage from "./pages/HabitTrackerPage";
import SharedCalendarPage from "./pages/SharedCalendarPage";
import JournalPage from "./pages/JournalPage";
import TripPlannerPage from "./pages/TripPlannerPage";
import MindfulnessPage from "./pages/MindfulnessPage";
import QuickNotesPage from "./pages/QuickNotesPage";
import HomeInventoryPage from "./pages/HomeInventoryPage";
import AdvisorsPage from "./pages/AdvisorsPage";
import AdvisorPortalPage from "./pages/AdvisorPortalPage";
import NotFound from "./pages/NotFound";

import ChildSetupPage from "./pages/ChildSetupPage";
import ChildDashboard from "./pages/ChildDashboard";
import { useAuth } from "@/lib/auth";

import { RequireAdult } from "@/components/auth/RequireAdult";

const RoleBasedHome = () => {
  const { user } = useAuth();
  if (user?.role === 'child') return <ChildDashboard />;
  return <Dashboard />;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/child-setup" element={<ChildSetupPage />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              {/* Accessible by everyone */}
              <Route path="/" element={<RoleBasedHome />} />
              <Route path="/household" element={<HouseholdPage />} />
              <Route path="/family" element={<FamilyPage />} />
              <Route path="/social" element={<SocialPage />} />
              <Route path="/activity" element={<ActivityFeedPage />} />
              <Route path="/pets" element={<PetsPage />} />
              <Route path="/habits" element={<HabitTrackerPage />} />
              <Route path="/calendar" element={<SharedCalendarPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/trips" element={<TripPlannerPage />} />

              {/* Adult-only routes */}
              <Route path="/relationship" element={<RequireAdult><RelationshipPage /></RequireAdult>} />
              <Route path="/finances" element={<RequireAdult><FinancesPage /></RequireAdult>} />
              <Route path="/health" element={<RequireAdult><HealthPage /></RequireAdult>} />
              <Route path="/career" element={<RequireAdult><CareerPage /></RequireAdult>} />
              <Route path="/future" element={<RequireAdult><FuturePage /></RequireAdult>} />
              <Route path="/ai-assistant" element={<RequireAdult><AIAssistantPage /></RequireAdult>} />
              <Route path="/settings" element={<RequireAdult><SettingsPage /></RequireAdult>} />
              <Route path="/life-timeline" element={<RequireAdult><LifeTimelinePage /></RequireAdult>} />
              <Route path="/emergency" element={<RequireAdult><EmergencyVaultPage /></RequireAdult>} />
              <Route path="/couple-goals" element={<RequireAdult><CoupleGoalsPage /></RequireAdult>} />
              <Route path="/documents" element={<RequireAdult><DocumentsVaultPage /></RequireAdult>} />
              <Route path="/academy" element={<RequireAdult><AcademyPage /></RequireAdult>} />
              <Route path="/wellbeing" element={<RequireAdult><WellbeingCheckInPage /></RequireAdult>} />
              <Route path="/vehicles" element={<RequireAdult><VehiclesPage /></RequireAdult>} />
              <Route path="/mindfulness" element={<MindfulnessPage />} />
              <Route path="/notes" element={<QuickNotesPage />} />
              <Route path="/home-inventory" element={<HomeInventoryPage />} />
              <Route path="/advisors" element={<AdvisorsPage />} />
              <Route path="/advisors/:id" element={<AdvisorPortalPage />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
