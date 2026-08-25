import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, BookOpen, Code, TerminalSquare, Briefcase } from "lucide-react";

export default function ResourcesPage() {
  const categories = [
    { id: "dsa", name: "DSA", icon: Code },
    { id: "cs", name: "CS Fundamentals", icon: TerminalSquare },
    { id: "aptitude", name: "Aptitude", icon: BookOpen },
    { id: "interview", name: "Interview Prep", icon: Briefcase },
  ];

  const resources = [
    { title: "Grokking the Coding Interview", category: "dsa", difficulty: "Medium", desc: "Comprehensive guide to algorithmic patterns." },
    { title: "CS50: Introduction to Computer Science", category: "cs", difficulty: "Easy", desc: "Harvard's famous intro to CS course." },
    { title: "Quantitative Aptitude Formulas", category: "aptitude", difficulty: "Easy", desc: "Cheat sheet for common quant problems." },
    { title: "System Design Primer", category: "cs", difficulty: "Hard", desc: "Learn how to design large-scale systems." },
    { title: "Behavioral Interview Questions", category: "interview", difficulty: "Medium", desc: "STAR method guide and common questions." },
    { title: "NeetCode 150", category: "dsa", difficulty: "Medium", desc: "Curated list of LeetCode problems." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="px-4 py-16 bg-muted/30 border-b">
        <div className="container mx-auto max-w-6xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">Resources</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Curated high-quality materials to accelerate your preparation. No endless tutorials, just what works.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 flex-1">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Navigation (Visual Only) */}
          <div className="md:w-64 space-y-2 shrink-0">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">Categories</h3>
            {categories.map((cat) => (
              <Button key={cat.id} variant="ghost" className="w-full justify-start gap-2">
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </Button>
            ))}
          </div>

          {/* Resources Grid */}
          <div className="flex-1 space-y-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
              {resources.map((res, i) => (
                <Card key={i} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="uppercase text-[10px]">{res.category}</Badge>
                      <Badge 
                        variant={res.difficulty === "Easy" ? "secondary" : res.difficulty === "Medium" ? "default" : "destructive"}
                        className="text-[10px]"
                      >
                        {res.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight">{res.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{res.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto pt-0">
                    <Button variant="secondary" className="w-full gap-2" size="sm">
                      Open Resource
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
