import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, BookOpen, Code, TerminalSquare, Briefcase } from "lucide-react";
import { resources } from "@/lib/data/resources";

export default function ResourcesPage() {
  const categories = [
    { id: "dsa", name: "DSA", icon: Code },
    { id: "cs", name: "CS Fundamentals", icon: TerminalSquare },
    { id: "aptitude", name: "Aptitude", icon: BookOpen },
    { id: "interview", name: "Interview Prep", icon: Briefcase },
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
              {resources.map((res) => (
                <Card key={res.id} className="flex flex-col">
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
                    {res.url ? <a href={res.url} target="_blank" rel="noopener noreferrer"><Button variant="secondary" className="w-full gap-2" size="sm">
                      Open Resource <ExternalLink className="w-4 h-4" />
                    </Button></a> : <Button variant="secondary" className="w-full gap-2" size="sm" disabled>Coming Soon</Button>}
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
