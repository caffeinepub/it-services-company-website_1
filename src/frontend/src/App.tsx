import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { AppDevelopmentPage } from './pages/AppDevelopmentPage';
import { SEOMarketingPage } from './pages/SEOMarketingPage';
import { AIMLPage } from './pages/AIMLPage';
import { CloudServicesPage } from './pages/CloudServicesPage';
import { BackendSupportPage } from './pages/BackendSupportPage';
import { BusinessManagementPage } from './pages/BusinessManagementPage';
import { OtherExpertisePage } from './pages/OtherExpertisePage';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const webDevRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/web-development',
  component: WebDevelopmentPage,
});

const appDevRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/app-development',
  component: AppDevelopmentPage,
});

const seoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/seo-marketing',
  component: SEOMarketingPage,
});

const aimlRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/ai-ml-agents',
  component: AIMLPage,
});

const cloudRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cloud-services',
  component: CloudServicesPage,
});

const backendRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/backend-support',
  component: BackendSupportPage,
});

const businessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/business-management',
  component: BusinessManagementPage,
});

const otherRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/other-expertise',
  component: OtherExpertisePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  webDevRoute,
  appDevRoute,
  seoRoute,
  aimlRoute,
  cloudRoute,
  backendRoute,
  businessRoute,
  otherRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
