import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Calendar } from "lucide-react";

export default function WhatWeDoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="px-4 py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">What We Do</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A structured approach to cracking software engineering placements.
          </p>
        </div>
      </section>

      {/* Core Areas */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-5xl space-y-16">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Data Structures & Algorithms</h2>
              <p className="text-muted-foreground">
                Mastering problem-solving is non-negotiable. We follow a structured curriculum covering all essential patterns.
              </p>
              <ul className="space-y-2">
                {["Arrays & Strings", "Linked Lists", "Trees & Graphs", "Dynamic Programming", "Systematic Problem Solving"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">CS Fundamentals</h2>
              <p className="text-muted-foreground">
                Beyond coding, interviewers test your understanding of how systems work under the hood.
              </p>
              <ul className="space-y-2">
                {["Object Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks", "SQL"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Placement Preparation</h2>
              <p className="text-muted-foreground">
                Turning technical skills into job offers requires specific preparation for the interview environment.
              </p>
              <ul className="space-y-2">
                {["Technical Mock Interviews", "HR & Behavioral Interviews", "Resume Reviews", "Live Coding Practice"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Career Growth</h2>
              <p className="text-muted-foreground">
                Building a profile that stands out to recruiters and tracking opportunities.
              </p>
              <ul className="space-y-2">
                {["Internship Opportunities", "Off-campus Strategies", "Hackathons & Projects", "LinkedIn Profile Optimization"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="px-4 py-16 md:py-24 bg-muted/50 border-t">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Weekly Schedule</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our community thrives on consistency. Here is what a typical week looks like.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { day: "Monday", title: "DSA Challenge", desc: "A new algorithm problem to start the week.", active: true },
              { day: "Wednesday", title: "CS Fundamentals", desc: "Deep dive into core OS/DBMS concepts.", active: true },
              { day: "Friday", title: "Problem Solving", desc: "Live session to discuss approaches.", active: true },
              { day: "Saturday", title: "Mock Interview", desc: "Peer-to-peer technical interviews.", active: true },
              { day: "Sunday", title: "Progress Review", desc: "Weekly reflection and goal setting.", active: true },
            ].map((schedule, i) => (
              <Card key={i} className="relative overflow-hidden border-primary/20">
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{schedule.day}</span>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg">{schedule.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <p className="text-sm text-muted-foreground">{schedule.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
