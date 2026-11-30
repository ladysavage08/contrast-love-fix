import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Counties from "./pages/Counties.tsx";
import CountyBohRecordings from "./pages/CountyBohRecordings";
import CountyPage from "./pages/CountyPage.tsx";
import Programs from "./pages/Programs.tsx";
import ProgramPage from "./pages/ProgramPage.tsx";
import HomeVisitingProgram from "./pages/HomeVisitingProgram.tsx";
import EnvironmentalHealth from "./pages/EnvironmentalHealth.tsx";
import EnvironmentalHealthPage from "./pages/EnvironmentalHealthPage.tsx";
import WomensHealth from "./pages/WomensHealth.tsx";
import WomensHealthPage from "./pages/WomensHealthPage.tsx";
import News from "./pages/News.tsx";
import NewsPost from "./pages/NewsPost.tsx";
import PublicHealthSeries from "./pages/PublicHealthSeries.tsx";
import Accessibility from "./pages/Accessibility.tsx";
import HumanTraffickingNotice from "./pages/HumanTraffickingNotice.tsx";
import Services from "./pages/Services.tsx";
import Directory from "./pages/Directory.tsx";
import Search from "./pages/Search.tsx";
import Sitemap from "./pages/Sitemap.tsx";
import Auth from "./pages/Auth.tsx";
import Admin from "./pages/Admin.tsx";
import AdminAlerts from "./pages/AdminAlerts.tsx";
import AdminNews from "./pages/AdminNews.tsx";
import AdminHero from "./pages/AdminHero.tsx";
import AdminBohRecordings from "./pages/AdminBohRecordings";
import AdminLinks from "./pages/AdminLinks.tsx";
import AdminContent from "./pages/AdminContent.tsx";
import AdminFooter from "./pages/AdminFooter.tsx";
import Wic from "./pages/Wic.tsx";
import BreastCancerAwareness from "./pages/BreastCancerAwareness";
import DiabetesAwarenessMonth from "./pages/DiabetesAwarenessMonth";
import HealthyPregnancySupport from "./pages/HealthyPregnancySupport";
import HivAids from "./pages/HivAids";
import Hopwa from "./pages/Hopwa.tsx";
import ProjectImpactAugusta from "./pages/ProjectImpactAugusta.tsx";
import HivPrevention from "./pages/HivPrevention.tsx";
import EmergencyPreparedness from "./pages/EmergencyPreparedness.tsx";
import GetWicRedirect from "./pages/GetWicRedirect.tsx";
import Calendar from "./pages/Calendar.tsx";
import WegoHome from "./pages/wego/WegoHome.tsx";
import WegoAbout from "./pages/wego/WegoAbout.tsx";
import WegoServices from "./pages/wego/WegoServices.tsx";
import WegoSchedule from "./pages/wego/WegoSchedule.tsx";
import WegoFaq from "./pages/wego/WegoFaq.tsx";
import WegoContact from "./pages/wego/WegoContact.tsx";
import AdminWegoRequests from "./pages/AdminWegoRequests.tsx";
import FluShot, { FluShotEs } from "./pages/FluShot.tsx";
import AdminFluClinics from "./pages/AdminFluClinics.tsx";
import NotFound from "./pages/NotFound.tsx";
import CountyScheduleNotice from "./pages/CountyScheduleNotice.tsx";
import SiteAlertBanner from "./components/SiteAlertBanner.tsx";
import SiteAlertModal from "./components/SiteAlertModal.tsx";
import AnalyticsTracker from "./components/AnalyticsTracker.tsx";
import ExternalLinkInterstitial from "./components/ExternalLinkInterstitial.tsx";

// Keep cached data for navigation, but always revalidate on focus/mount
// so admin updates flow to the live site without a page refresh.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <a
        href="#main"
        className="skip-link"
      >
        Skip to main content
      </a>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SiteAlertBanner />
        <SiteAlertModal />
        <AnalyticsTracker />
        <ExternalLinkInterstitial />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/counties" element={<Counties />} />
          <Route path="/counties/:slug" element={<CountyPage />} />
          <Route path="/counties/:slug/schedule-notice" element={<CountyScheduleNotice />} />
          <Route path="/counties/:slug/boh-recordings" element={<CountyBohRecordings />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/home-visiting-program" element={<HomeVisitingProgram />} />
          <Route path="/programs/emergency-preparedness" element={<EmergencyPreparedness />} />
          <Route path="/programs/project-impact-augusta" element={<ProjectImpactAugusta />} />
          <Route path="/programs/hiv-prevention" element={<HivPrevention />} />
          <Route path="/programs/:slug" element={<ProgramPage />} />
          <Route path="/environmental-health" element={<EnvironmentalHealth />} />
          <Route path="/environmental-health/:slug" element={<EnvironmentalHealthPage />} />
          <Route path="/womens-health" element={<WomensHealth />} />
          <Route path="/womens-health/:slug" element={<WomensHealthPage />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/what-is-public-health-article-series" element={<PublicHealthSeries />} />
          <Route
            path="/news/justin-case-prepare-your-family-for-a-weather-disaster-september-2026"
            element={<Navigate to="/news/just-in-case-prepare-your-family-for-a-weather-disaster-september-2026" replace />}
          />
          <Route
            path="/news/mobile-clinic-lincoln-2026-09-15"
            element={<Navigate to="/news/mobile-clinic-lincoln-2026-09-22" replace />}
          />
          <Route path="/news/:slug" element={<NewsPost />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/human-trafficking-notice" element={<HumanTraffickingNotice />} />
          <Route path="/services" element={<Services />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/search" element={<Search />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/alerts" element={<AdminAlerts />} />
          <Route path="/admin/news" element={<AdminNews />} />
          <Route path="/admin/hero" element={<AdminHero />} />
          <Route path="/admin/links" element={<AdminLinks />} />
          <Route path="/admin/boh-recordings" element={<AdminBohRecordings />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/footer" element={<AdminFooter />} />
          <Route path="/wic" element={<Wic />} />
          <Route path="/hopwa" element={<Hopwa />} />
          <Route path="/breastcancer" element={<BreastCancerAwareness />} />
          <Route path="/diabetes-awareness-month" element={<DiabetesAwarenessMonth />} />
          <Route path="/healthy-pregnancy-support" element={<HealthyPregnancySupport />} />
          <Route path="/health/hiv-aids" element={<HivAids />} />
          <Route path="/getwic" element={<GetWicRedirect />} />
          <Route path="/getwic/" element={<GetWicRedirect />} />
          <Route path="/GetWIC" element={<GetWicRedirect />} />
          <Route path="/GetWic" element={<GetWicRedirect />} />
          <Route path="/GETWIC" element={<GetWicRedirect />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/events" element={<Calendar />} />
          <Route path="/wego" element={<WegoHome />} />
          <Route path="/wego/about" element={<WegoAbout />} />
          <Route path="/wego/services" element={<WegoServices />} />
          <Route path="/wego/schedule" element={<WegoSchedule />} />
          <Route path="/wego/faq" element={<WegoFaq />} />
          <Route path="/wego/contact" element={<WegoContact />} />
          <Route path="/admin/wego-requests" element={<AdminWegoRequests />} />
          <Route path="/flushot" element={<FluShot />} />
          <Route path="/flushot/es" element={<FluShotEs />} />
          <Route path="/admin/flu-clinics" element={<AdminFluClinics />} />
          <Route path="/FluShot" element={<FluShot />} />
          <Route path="/FLUSHOT" element={<FluShot />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
