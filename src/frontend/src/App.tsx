import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from './components/theme/ThemeProvider';
import Landing from './pages/public/Landing';
import Onboarding from './pages/Onboarding';
import StudentDashboard from './pages/student/StudentDashboard';
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProfileEditor from './pages/student/ProfileEditor';
import StudentProfilePublic from './pages/public/StudentProfilePublic';
import BrowseStudents from './pages/recruiter/BrowseStudents';
import Shortlist from './pages/recruiter/Shortlist';
import CreateRequest from './pages/recruiter/CreateRequest';
import ProjectDetail from './pages/projects/ProjectDetail';
import Credits from './pages/student/Credits';
import StudentApprovals from './pages/admin/StudentApprovals';
import UserApprovals from './pages/admin/UserApprovals';
import AgencyRequestsAdmin from './pages/admin/AgencyRequestsAdmin';
import ChatMonitor from './pages/admin/ChatMonitor';
import CreditsMonitor from './pages/admin/CreditsMonitor';
import Disputes from './pages/admin/Disputes';
import AppShell from './components/layout/AppShell';
import { RequireAuth, RequireOnboarded, RequireAdmin } from './router/RouteGuards';
import { Toaster } from './components/ui/sonner';

const rootRoute = createRootRoute({
  component: () => (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Outlet />
      <Toaster />
    </ThemeProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Landing,
});

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/onboarding',
  component: () => (
    <RequireAuth>
      <Onboarding />
    </RequireAuth>
  ),
});

const studentDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <StudentDashboard />
      </AppShell>
    </RequireOnboarded>
  ),
});

const profileEditorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student/profile',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <ProfileEditor />
      </AppShell>
    </RequireOnboarded>
  ),
});

const creditsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student/credits',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <Credits />
      </AppShell>
    </RequireOnboarded>
  ),
});

const studentProfilePublicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile/$principalId',
  component: StudentProfilePublic,
});

const recruiterDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recruiter',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <RecruiterDashboard />
      </AppShell>
    </RequireOnboarded>
  ),
});

const browseStudentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recruiter/browse',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <BrowseStudents />
      </AppShell>
    </RequireOnboarded>
  ),
});

const shortlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recruiter/shortlist',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <Shortlist />
      </AppShell>
    </RequireOnboarded>
  ),
});

const createRequestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recruiter/create',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <CreateRequest />
      </AppShell>
    </RequireOnboarded>
  ),
});

const projectDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/project/$projectId',
  component: () => (
    <RequireOnboarded>
      <AppShell>
        <ProjectDetail />
      </AppShell>
    </RequireOnboarded>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <AdminDashboard />
      </AppShell>
    </RequireAdmin>
  ),
});

const studentApprovalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/student-approvals',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <StudentApprovals />
      </AppShell>
    </RequireAdmin>
  ),
});

const userApprovalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/user-approvals',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <UserApprovals />
      </AppShell>
    </RequireAdmin>
  ),
});

const agencyRequestsAdminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/agency-requests',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <AgencyRequestsAdmin />
      </AppShell>
    </RequireAdmin>
  ),
});

const chatMonitorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/chat-monitor',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <ChatMonitor />
      </AppShell>
    </RequireAdmin>
  ),
});

const creditsMonitorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/credits-monitor',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <CreditsMonitor />
      </AppShell>
    </RequireAdmin>
  ),
});

const disputesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/disputes',
  component: () => (
    <RequireAdmin>
      <AppShell>
        <Disputes />
      </AppShell>
    </RequireAdmin>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  onboardingRoute,
  studentDashboardRoute,
  profileEditorRoute,
  creditsRoute,
  studentProfilePublicRoute,
  recruiterDashboardRoute,
  browseStudentsRoute,
  shortlistRoute,
  createRequestRoute,
  projectDetailRoute,
  adminDashboardRoute,
  studentApprovalsRoute,
  userApprovalsRoute,
  agencyRequestsAdminRoute,
  chatMonitorRoute,
  creditsMonitorRoute,
  disputesRoute,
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
