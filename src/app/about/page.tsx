import { Users, Target, Zap, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="px-4 py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">About CodeConnect</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We are a collective of driven students dedicated to mastering the art of software engineering and securing top-tier placements.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Most students navigate their placement preparation in isolation, leading to burnout, inconsistency, and missed opportunities. CodeConnect was founded to bridge this gap by providing a structured, community-driven environment.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that preparation shouldn&apos;t be a solo journey. By combining rigorous practice with peer accountability, we help students build the skills and confidence needed to excel in technical interviews.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-primary/10 rounded-xl space-y-3">
                <Target className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Focused Goals</h3>
                <p className="text-sm text-muted-foreground">Clear milestones for DSA and CS fundamentals.</p>
              </div>
              <div className="p-6 bg-primary/10 rounded-xl space-y-3 mt-8">
                <Users className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Peer Learning</h3>
                <p className="text-sm text-muted-foreground">Learn from the experiences and mistakes of others.</p>
              </div>
              <div className="p-6 bg-primary/10 rounded-xl space-y-3">
                <Zap className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Consistency</h3>
                <p className="text-sm text-muted-foreground">Daily challenges to keep you on track.</p>
              </div>
              <div className="p-6 bg-primary/10 rounded-xl space-y-3 mt-8">
                <Shield className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Quality First</h3>
                <p className="text-sm text-muted-foreground">Curated resources over endless tutorials.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Culture */}
      <section className="px-4 py-16 md:py-24 bg-muted/50 border-t">
        <div className="container mx-auto max-w-4xl text-center space-y-12">
          <h2 className="text-3xl font-bold tracking-tight">Our Culture</h2>
          <div className="grid sm:grid-cols-3 gap-8 text-left">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Help Before Asking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  The best way to solidify your own knowledge is to explain it to someone else. We encourage helping peers before seeking help.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">No Ego</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Everyone starts somewhere. We foster an environment where asking &quot;basic&quot; questions is encouraged, and knowledge is shared freely.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Action over Planning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Spending weeks building a study schedule is useless without execution. We bias towards action, solving problems daily.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
