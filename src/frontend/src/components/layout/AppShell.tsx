import { ReactNode } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Menu, Home, User, Briefcase, Users, Shield, DollarSign, MessageSquare, FileText, Settings } from 'lucide-react';
import { ThemeToggle } from '../theme/ThemeToggle';
import LoginButton from '../auth/LoginButton';
import BrandMark from '../branding/BrandMark';
import { AccountType } from '../../backend';

export default function AppShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { userProfile, isAdmin } = useCurrentUser();

  const getNavItems = () => {
    if (!userProfile) return [];

    if (isAdmin) {
      return [
        { label: 'Dashboard', icon: Home, path: '/admin' },
        { label: 'Student Approvals', icon: FileText, path: '/admin/student-approvals' },
        { label: 'User Approvals', icon: Users, path: '/admin/user-approvals' },
        { label: 'Agency Requests', icon: Briefcase, path: '/admin/agency-requests' },
        { label: 'Chat Monitor', icon: MessageSquare, path: '/admin/chat-monitor' },
        { label: 'Credits Monitor', icon: DollarSign, path: '/admin/credits-monitor' },
        { label: 'Disputes', icon: Shield, path: '/admin/disputes' },
      ];
    }

    if (userProfile.accountType === AccountType.student) {
      return [
        { label: 'Dashboard', icon: Home, path: '/student' },
        { label: 'My Profile', icon: User, path: '/student/profile' },
        { label: 'Skill Credits', icon: DollarSign, path: '/student/credits' },
      ];
    }

    if (userProfile.accountType === AccountType.recruiter) {
      return [
        { label: 'Dashboard', icon: Home, path: '/recruiter' },
        { label: 'Browse Students', icon: Users, path: '/recruiter/browse' },
        { label: 'Shortlist', icon: Briefcase, path: '/recruiter/shortlist' },
        { label: 'Create Request', icon: FileText, path: '/recruiter/create' },
      ];
    }

    return [];
  };

  const navItems = getNavItems();

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <Button
          key={item.path}
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => navigate({ to: item.path })}
        >
          <item.icon className="h-5 w-5" />
          {item.label}
        </Button>
      ))}
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <div className="flex flex-col gap-2 mt-8">
                  <NavLinks />
                </div>
              </SheetContent>
            </Sheet>
            <BrandMark />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LoginButton />
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden md:flex w-64 border-r min-h-[calc(100vh-4rem)] flex-col gap-2 p-4">
          <NavLinks />
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>

      <footer className="border-t mt-auto">
        <div className="container py-6 px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} BOUNTIV. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
