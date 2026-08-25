import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trophy, Clock, Users, Code, Activity } from "lucide-react";

export default function ChallengesPage() {
  const leaderboardData = [
    { rank: 1, name: "Rahul Sharma", solved: 145, points: 2900 },
    { rank: 2, name: "Priya Patel", solved: 142, points: 2840 },
    { rank: 3, name: "Aditya Singh", solved: 138, points: 2760 },
    { rank: 4, name: "Neha Gupta", solved: 135, points: 2700 },
    { rank: 5, name: "Arjun Kumar", solved: 130, points: 2600 },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="px-4 py-16 bg-muted/30">
        <div className="container mx-auto max-w-6xl space-y-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Challenges</h1>
            <p className="text-lg text-muted-foreground">Test your skills with our weekly coding challenges.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 flex-1">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-3 gap-8">
          
          {/* Main Challenge Section */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold tracking-tight">Active Challenge</h2>
            
            <Card className="border-primary/20 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="default">Weekly DSA</Badge>
                  <span className="flex items-center text-sm font-medium text-green-600 dark:text-green-400">
                    <Activity className="w-4 h-4 mr-1" /> Open
                  </span>
                </div>
                <CardTitle className="text-2xl">Reverse an Array in-place</CardTitle>
                <CardDescription>
                  Write a function that reverses a string. The input string is given as an array of characters. You must do this by modifying the input array in-place with O(1) extra memory.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-muted-foreground flex items-center"><Activity className="w-4 h-4 mr-1"/> Difficulty</span>
                    <span className="font-medium text-green-600">Easy</span>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-muted-foreground flex items-center"><Code className="w-4 h-4 mr-1"/> Topic</span>
                    <span className="font-medium">Arrays</span>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-muted-foreground flex items-center"><Users className="w-4 h-4 mr-1"/> Participants</span>
                    <span className="font-medium">128</span>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-muted-foreground flex items-center"><Clock className="w-4 h-4 mr-1"/> Closes In</span>
                    <span className="font-medium">2d 14h</span>
                  </div>
                </div>
                <Button className="w-full sm:w-auto">View Challenge</Button>
              </CardContent>
            </Card>

            <div className="space-y-4 pt-8">
              <h3 className="text-xl font-bold">Previous Challenges</h3>
              {[
                { title: "Valid Parentheses", difficulty: "Easy", topic: "Stack", participants: 245 },
                { title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Linked List", participants: 89 },
                { title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "Sliding Window", participants: 190 },
              ].map((challenge, i) => (
                <Card key={i}>
                  <CardHeader className="py-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-lg">{challenge.title}</CardTitle>
                        <CardDescription>{challenge.topic} • {challenge.participants} participants</CardDescription>
                      </div>
                      <Badge variant={challenge.difficulty === "Easy" ? "secondary" : challenge.difficulty === "Medium" ? "default" : "destructive"}>
                        {challenge.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Leaderboard Sidebar */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Leaderboard</h2>
            <Card>
              <CardHeader className="bg-muted/50 pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Top Performers
                </CardTitle>
                <CardDescription>Current Season</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  <div className="grid grid-cols-[30px_1fr_60px_60px] p-4 text-xs font-semibold text-muted-foreground uppercase">
                    <div>Rank</div>
                    <div>Student</div>
                    <div className="text-right">Solved</div>
                    <div className="text-right">Pts</div>
                  </div>
                  {leaderboardData.map((user) => (
                    <div key={user.rank} className="grid grid-cols-[30px_1fr_60px_60px] p-4 items-center text-sm hover:bg-muted/50 transition-colors">
                      <div className="font-bold text-muted-foreground">
                        {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : user.rank === 3 ? "🥉" : user.rank}
                      </div>
                      <div className="font-medium truncate pr-2">{user.name}</div>
                      <div className="text-right">{user.solved}</div>
                      <div className="text-right font-semibold text-primary">{user.points}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
