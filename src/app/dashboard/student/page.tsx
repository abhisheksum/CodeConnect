import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Flame, Trophy, CheckCircle2, Calendar, BookOpen, TerminalSquare, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function StudentDashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, Student 👋</h1>
            <p className="text-muted-foreground">Here is your progress and tasks for this week.</p>
          </div>
          <div className="flex gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 flex items-center gap-3">
                <Flame className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current Streak</p>
                  <p className="text-2xl font-bold">12 Days</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 flex items-center gap-3">
                <Trophy className="h-8 w-8 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Rank</p>
                  <p className="text-2xl font-bold">#42</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Progress Overview */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold">Track Progress</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "DSA Preparation", value: 65, icon: TerminalSquare },
                  { title: "CS Fundamentals", value: 40, icon: BookOpen },
                  { title: "Aptitude", value: 85, icon: BookOpen },
                  { title: "Interview Prep", value: 30, icon: Briefcase },
                ].map((item, i) => (
                  <Card key={i}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-primary" />
                          {item.title}
                        </span>
                        <span>{item.value}%</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="w-full bg-secondary rounded-full h-2.5">
                        <div className="bg-primary h-2.5 rounded-full" style={{ width: `${item.value}%` }}></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Core CS Progress</h2>
                <Link href="/subjects" className="text-sm font-medium text-primary">Open roadmap</Link>
              </div>
              <Card>
                <CardContent className="space-y-4 p-5">
                  <div className="flex items-center justify-between text-sm font-medium"><span>Overall CS Progress</span><span>68%</span></div>
                  <div className="h-2.5 w-full rounded-full bg-secondary"><div className="h-2.5 rounded-full bg-primary" style={{ width: "68%" }} /></div>
                  <div className="grid grid-cols-2 gap-3 text-sm">{[{ name: "DSA", value: 65 }, { name: "DBMS", value: 75 }, { name: "OS", value: 60 }, { name: "CN", value: 55 }, { name: "OOP", value: 80 }, { name: "SQL", value: 70 }].map((item) => <div key={item.name} className="flex items-center justify-between"><span className="text-muted-foreground">{item.name}</span><span className="font-medium">{item.value}%</span></div>)}</div>
                </CardContent>
              </Card>
            </section>

            {/* This Week's Tasks */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">This Week's Tasks</h2>
                <span className="text-sm font-medium text-primary">2/4 Completed</span>
              </div>
              <Card>
                <CardContent className="p-0 divide-y">
                  {[
                    { text: "Solve 10 DSA problems", done: true },
                    { text: "Complete DBMS normalization quiz", done: true },
                    { text: "Attend Friday community problem-solving session", done: false },
                    { text: "Participate in Weekly Challenge", done: false },
                  ].map((task, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors">
                      <div className={`flex shrink-0 h-5 w-5 rounded-full border ${task.done ? 'bg-primary border-primary' : 'border-primary/50'} items-center justify-center`}>
                        {task.done && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                      </div>
                      <span className={`${task.done ? 'text-muted-foreground line-through' : 'font-medium'}`}>
                        {task.text}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Upcoming Events */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold">Upcoming</h2>
              <div className="space-y-4">
                {[
                  { title: "Weekly DSA Challenge", date: "Tomorrow, 10:00 AM", type: "Challenge" },
                  { title: "Mock Interview: Graphs", date: "Saturday, 2:00 PM", type: "Peer Session" },
                  { title: "Resume Review", date: "Sunday, 5:00 PM", type: "Workshop" },
                ].map((event, i) => (
                  <Card key={i}>
                    <CardContent className="p-4 flex gap-4">
                      <div className="bg-primary/10 rounded-lg p-3 shrink-0 flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{event.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                        <span className="inline-block px-2 py-0.5 mt-2 rounded-full bg-secondary text-xs font-medium">
                          {event.type}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Link href="/challenges">
                  <Button variant="outline" className="w-full justify-start">Go to Challenges</Button>
                </Link>
                <Link href="/resources">
                  <Button variant="outline" className="w-full justify-start">View Resources</Button>
                </Link>
                <Button variant="secondary" className="w-full justify-start">Update Profile</Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
