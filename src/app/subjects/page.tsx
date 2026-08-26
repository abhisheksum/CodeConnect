"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Target, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SUBJECTS } from "@/lib/subjects/subjects";
import { PLACEMENT_ROADMAP } from "@/lib/subjects/roadmap";
import { ROLE_PREP } from "@/lib/subjects/roles";

const priorityLabels = { tier1: "Tier 1 · Highest priority", tier2: "Tier 2 · High priority", tier3: "Tier 3 · Role dependent" };
const priorityVariant = (priority: keyof typeof priorityLabels) => priority === "tier1" ? "default" : priority === "tier2" ? "secondary" : "outline";

export default function SubjectsPage() {
  const [query, setQuery] = React.useState("");
  const [priority, setPriority] = React.useState("all");
  const [difficulty, setDifficulty] = React.useState("all");
  const [role, setRole] = React.useState("all");
  const filtered = SUBJECTS.filter((subject) => {
    const haystack = `${subject.name} ${subject.description} ${subject.topics.map((topic) => topic.name).join(" ")}`.toLowerCase();
    const roleTrack = ROLE_PREP.find((track) => track.id === role);
    const matchesRole = role === "all" || roleTrack?.recommendations.some((item) => item.subjectId === subject.id);
    return haystack.includes(query.toLowerCase()) && matchesRole && (priority === "all" || subject.priority === priority) && (difficulty === "all" || subject.difficulty === difficulty);
  });

  return <div className="min-h-screen bg-muted/20">
    <section className="border-b bg-muted/30 px-4 py-14"><div className="container mx-auto max-w-6xl space-y-4">
      <Badge variant="outline">PLACEMENT PREPARATION</Badge><h1 className="text-4xl font-bold tracking-tight">Core CS</h1>
      <p className="max-w-2xl text-lg text-muted-foreground">A focused path through the subjects that show up in online assessments, technical interviews, and software engineering rounds.</p>
    </div></section>
    <main className="container mx-auto max-w-6xl space-y-16 px-4 py-12">
      <section className="space-y-5"><div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><h2 className="text-2xl font-bold">Explore subjects</h2><p className="text-muted-foreground">Start with Tier 1, then follow the path your target role needs.</p></div><span className="text-sm text-muted-foreground">{filtered.length} of {SUBJECTS.length} subjects</span></div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4"><label className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input aria-label="Search subjects and topics" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search subjects or topics" className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></label><select aria-label="Filter by placement priority" value={priority} onChange={(event) => setPriority(event.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm"><option value="all">All priorities</option><option value="tier1">Tier 1</option><option value="tier2">Tier 2</option><option value="tier3">Tier 3</option></select><select aria-label="Filter by difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm"><option value="all">All difficulties</option><option>Easy</option><option>Medium</option><option>Hard</option></select><select aria-label="Filter by target role" value={role} onChange={(event) => setRole(event.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm"><option value="all">All target roles</option>{ROLE_PREP.map((track) => <option key={track.id} value={track.id}>{track.name}</option>)}</select></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map((subject) => <Card key={subject.id} className="flex flex-col"><CardHeader className="space-y-3"><div className="flex items-start justify-between gap-2"><Badge variant={priorityVariant(subject.priority) as "default" | "secondary" | "outline"}>{priorityLabels[subject.priority]}</Badge><span className="text-xs text-muted-foreground">{subject.difficulty}</span></div><CardTitle className="text-lg">{subject.name}</CardTitle><CardDescription>{subject.description}</CardDescription></CardHeader><CardContent className="mt-auto space-y-4"><div className="flex justify-between text-xs text-muted-foreground"><span>{subject.topics.length} topics</span><span>{subject.estimatedTime}</span></div><Link href={`/subjects/${subject.slug}`}><Button className="w-full gap-2" variant="outline">Open subject <ArrowRight className="h-4 w-4" /></Button></Link></CardContent></Card>)}</div>
      </section>
      <section className="space-y-5"><div><h2 className="text-2xl font-bold">Placement Roadmap</h2><p className="text-muted-foreground">A recommended order you can adjust as your interview date changes.</p></div><div className="grid gap-3 md:grid-cols-2">{PLACEMENT_ROADMAP.map((phase) => <Card key={phase.id}><CardContent className="flex gap-4 p-5"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{phase.phase}</div><div className="space-y-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{phase.title}</h3><span className="text-xs text-muted-foreground">{phase.estimatedWeeks} weeks</span></div><p className="text-sm text-muted-foreground">{phase.description}</p></div></CardContent></Card>)}</div></section>
      <section className="space-y-5"><div><h2 className="text-2xl font-bold">Prepare Based on Your Target Role</h2><p className="text-muted-foreground">Use role weighting to decide what to revise next.</p></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{ROLE_PREP.map((role) => <Card key={role.id}><CardHeader><CardTitle className="text-base flex items-center gap-2"><Target className="h-4 w-4 text-primary" />{role.name}</CardTitle><CardDescription>{role.description}</CardDescription></CardHeader><CardContent className="space-y-2">{role.recommendations.map((recommendation) => <div key={recommendation.subjectId} className="flex items-center justify-between text-sm"><span>{SUBJECTS.find((subject) => subject.id === recommendation.subjectId)?.shortName ?? recommendation.subjectId}</span><span className="text-yellow-500" aria-label={`${recommendation.stars} out of 5 priority`}>{"★".repeat(recommendation.stars)}<span className="text-muted-foreground">{"★".repeat(5 - recommendation.stars)}</span></span></div>)}</CardContent></Card>)}</div></section>
    </main>
  </div>;
}