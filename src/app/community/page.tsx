import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { MessageSquare, Target, Trophy, TrendingUp, AlertCircle } from "lucide-react";

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="px-4 py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Our Community</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A high-signal environment for ambitious students.
          </p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardHeader>
                <MessageSquare className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Learn Together</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ask questions, explain concepts, and share resources. The community acts as your 24/7 peer review system.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Stay Accountable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Set weekly goals and track your progress openly. Public accountability drastically reduces procrastination.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Trophy className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Compete</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Participate in weekly coding challenges and climb the leaderboards. Healthy competition drives faster improvement.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Grow Together</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Share off-campus opportunities, collaborate on side projects, and conduct mock interviews with peers.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-8">Community Rules</h2>
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                  Code of Conduct
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-4 text-muted-foreground">
                  <li><strong className="text-foreground">Respect everyone.</strong> Toxic behavior, arrogance, or gatekeeping will lead to immediate removal.</li>
                  <li><strong className="text-foreground">No spam.</strong> Keep discussions focused on engineering, preparation, and career growth.</li>
                  <li><strong className="text-foreground">No irrelevant promotions.</strong> Do not self-promote unrelated events or spam referral links.</li>
                  <li><strong className="text-foreground">Help before asking.</strong> If you need help, be prepared to help others when they need it.</li>
                  <li><strong className="text-foreground">Stay consistent.</strong> Inactive members may be removed to maintain a high-signal environment.</li>
                  <li><strong className="text-foreground">No cheating in challenges.</strong> Plagiarizing solutions defeats the purpose of practice.</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
