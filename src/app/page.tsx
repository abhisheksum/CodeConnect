import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Code2, BookOpen, Users, TerminalSquare, CheckCircle2, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="px-4 py-24 md:py-32 flex flex-col items-center text-center space-y-8 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]">
        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
          Applications now open for Fall 2026
        </div>
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter sm:text-5xl xl:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Connect. Code. Prepare. Get Placed.
          </h1>
          <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto">
            A focused coding community for 3rd and 4th-year students preparing for software engineering placements.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/apply">
            <Button size="lg" className="w-full sm:w-auto group">
              Apply to Join
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/community">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Explore Community
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 md:py-24 bg-muted/50 border-y">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Built for students who are serious about placements.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to crack top tech companies, in one structured community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <TerminalSquare className="h-10 w-10 text-primary mb-4" />
                <CardTitle>DSA & Problem Solving</CardTitle>
                <CardDescription>
                  Practice consistently and improve your problem-solving skills with daily challenges.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <BookOpen className="h-10 w-10 text-primary mb-4" />
                <CardTitle>CS Fundamentals</CardTitle>
                <CardDescription>
                  Strengthen your core concepts in OOP, DBMS, OS, Computer Networks and SQL.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Code2 className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Interview Preparation</CardTitle>
                <CardDescription>
                  Prepare for technical and HR interviews through structured practice and mock sessions.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Peer Community</CardTitle>
                <CardDescription>
                  Learn with motivated students, share knowledge, and stay accountable to your goals.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Why CodeConnect */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Don&apos;t prepare for placements alone.
          </h2>
          <p className="text-lg text-muted-foreground">
            Most students prepare inconsistently, jump between resources, and struggle to stay accountable. CodeConnect creates a focused environment where students can prepare together, practice consistently, and learn from each other.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 pt-8 font-medium text-lg">
            <span>Learn</span>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
            <span>Practice</span>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
            <span>Compete</span>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
            <span>Improve</span>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
            <span className="text-primary font-bold">Interview</span>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="px-4 py-16 md:py-24 bg-muted/50 border-y">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Apply", desc: "Submit your application detailing your background and goals." },
              { step: "02", title: "Get Selected", desc: "Applications are reviewed based on eligibility, commitment and preparation goals." },
              { step: "03", title: "Join", desc: "Get access to the private community and platform resources." },
              { step: "04", title: "Prepare Together", desc: "Participate in challenges, discussions, mock interviews and preparation activities." },
            ].map((item, i) => (
              <div key={i} className="relative space-y-4">
                <div className="text-5xl font-extrabold text-muted/50 dark:text-muted/20">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Who Can Join?</h2>
            <p className="text-muted-foreground">Limited membership. Quality over quantity.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            {[
              "3rd-year engineering students",
              "4th-year engineering students",
              "Students serious about software placements",
              "Students willing to participate consistently"
            ].map((req, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-lg border bg-card">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="font-medium">{req}</span>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <Link href="/apply">
              <Button size="lg" className="px-8">Start Your Application</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
