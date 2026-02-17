import { useNavigate } from '@tanstack/react-router';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Users, Briefcase, Award, Zap, ArrowRight } from 'lucide-react';
import LoginButton from '../../components/auth/LoginButton';
import { ThemeToggle } from '../../components/theme/ThemeToggle';
import { useEffect } from 'react';
import { AccountType } from '../../backend';

export default function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated, isOnboarded, userProfile } = useCurrentUser();

  useEffect(() => {
    if (isAuthenticated && isOnboarded && userProfile) {
      if (userProfile.accountType === AccountType.student) {
        navigate({ to: '/student' });
      } else if (userProfile.accountType === AccountType.recruiter) {
        navigate({ to: '/recruiter' });
      }
    } else if (isAuthenticated && !isOnboarded) {
      navigate({ to: '/onboarding' });
    }
  }, [isAuthenticated, isOnboarded, userProfile, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center">
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            BOUNTIV
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LoginButton />
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <section className="text-center mb-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Where Student Skills Become Bounties
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect talented college students with recruiters, startups, and businesses looking for affordable, high-quality talent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="gap-2 text-lg px-8" onClick={() => navigate({ to: '/onboarding' })}>
                Get Started <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => navigate({ to: '/recruiter/browse' })}>
                Browse Talent
              </Button>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How BOUNTIV Works</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Marketplace Mode</CardTitle>
                <CardDescription className="text-base">Direct hiring between recruiters and students</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Browse student profiles and portfolios</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Hire instantly with no bidding required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Direct communication and project management</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Agency Mode</CardTitle>
                <CardDescription className="text-base">BOUNTIV-managed projects with vetted students</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Submit your project requirements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>We assign the best-fit vetted students</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Quality assurance and delivery management</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <Award className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Skill Credits System</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Students earn credits through projects and ratings. Recruiters use credits to unlock premium profiles and boost visibility.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Verified Profiles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All student profiles are reviewed and approved. View portfolios, skills, and ratings before hiring.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Briefcase className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Project Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track milestones, communicate in-platform, and manage deliveries with built-in workflow tools.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="text-center py-16 bg-primary/5 rounded-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join BOUNTIV today and connect with the next generation of talent or start earning with your skills.
          </p>
          <Button size="lg" className="gap-2 text-lg px-8" onClick={() => navigate({ to: '/onboarding' })}>
            Join BOUNTIV <ArrowRight className="h-5 w-5" />
          </Button>
        </section>
      </main>

      <footer className="border-t mt-20">
        <div className="container mx-auto py-8 px-4 text-center text-sm text-muted-foreground">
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
