import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Users, FileText, Activity, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function AdminDashboardPage() {
  const applications = [
    { name: "Rahul Sharma", college: "NIT Surathkal", year: "3rd", dsa: "Intermediate", status: "Pending", commitment: "15 hrs/wk" },
    { name: "Priya Patel", college: "BITS Pilani", year: "4th", dsa: "Advanced", status: "Selected", commitment: "20 hrs/wk" },
    { name: "Aditya Singh", college: "VIT Vellore", year: "3rd", dsa: "Beginner", status: "Shortlisted", commitment: "10 hrs/wk" },
    { name: "Neha Gupta", college: "Delhi Tech Univ", year: "4th", dsa: "Intermediate", status: "Pending", commitment: "12 hrs/wk" },
    { name: "Arjun Kumar", college: "SRM Chennai", year: "3rd", dsa: "Beginner", status: "Rejected", commitment: "5 hrs/wk" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage applications and community operations.</p>
          </div>
          <Button variant="outline">Download Report</Button>
        </div>

        {/* Overview Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,248</div>
              <p className="text-xs text-muted-foreground">+12% from last cohort</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Selected Students</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">150</div>
              <p className="text-xs text-muted-foreground">Cohort target: 200</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">132</div>
              <p className="text-xs text-muted-foreground">88% retention rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weekly Participation</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">-2% from last week</p>
            </CardContent>
          </Card>
        </div>

        {/* Applications Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                  <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">College</th>
                    <th className="px-4 py-3 font-medium">Year</th>
                    <th className="px-4 py-3 font-medium">DSA Level</th>
                    <th className="px-4 py-3 font-medium">Commitment</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {applications.map((app, i) => (
                    <tr key={i} className="bg-background hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-4 font-medium">{app.name}</td>
                      <td className="px-4 py-4">{app.college}</td>
                      <td className="px-4 py-4">{app.year}</td>
                      <td className="px-4 py-4">{app.dsa}</td>
                      <td className="px-4 py-4">{app.commitment}</td>
                      <td className="px-4 py-4">
                        <Badge variant={
                          app.status === 'Selected' ? 'default' : 
                          app.status === 'Shortlisted' ? 'secondary' :
                          app.status === 'Rejected' ? 'destructive' : 'outline'
                        }>
                          {app.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-right space-x-2">
                        <Button variant="ghost" size="sm">View</Button>
                        <Button variant="outline" size="sm">Select</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-center">
              <Button variant="secondary">View All Applications</Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Quick Management Links */}
        <div className="grid sm:grid-cols-4 gap-4">
          <Button variant="outline" className="h-24 flex flex-col gap-2">
            <Activity className="h-5 w-5" />
            Manage Challenges
          </Button>
          <Button variant="outline" className="h-24 flex flex-col gap-2">
            <FileText className="h-5 w-5" />
            Manage Resources
          </Button>
          <Button variant="outline" className="h-24 flex flex-col gap-2">
            <Users className="h-5 w-5" />
            Manage Members
          </Button>
          <Button variant="outline" className="h-24 flex flex-col gap-2 text-primary border-primary/20 bg-primary/5 hover:bg-primary/10">
            <CheckCircle className="h-5 w-5" />
            Post Announcement
          </Button>
        </div>

      </div>
    </div>
  );
}
