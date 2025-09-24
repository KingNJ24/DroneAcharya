import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { FolderOpen, Users, Building, TrendingUp, Clock, Star, ArrowRight, Plus } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="font-playfair font-bold text-3xl text-foreground">Welcome back, Arjun!</h1>
        <p className="text-muted-foreground">Here's what's happening with your drone innovation journey today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mentorship Sessions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 scheduled this week</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Company Interests</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">2 new this week</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">+18% from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-playfair">Recent Projects</CardTitle>
                  <CardDescription>Your latest drone innovation projects</CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: "Autonomous Delivery Drone",
                  description: "AI-powered navigation system for urban delivery",
                  progress: 75,
                  tags: ["AI", "Navigation", "Delivery"],
                  status: "In Progress",
                },
                {
                  title: "Agricultural Monitoring System",
                  description: "IoT sensors for crop health monitoring",
                  progress: 45,
                  tags: ["IoT", "Agriculture", "Sensors"],
                  status: "Development",
                },
                {
                  title: "Search & Rescue Drone",
                  description: "Thermal imaging for emergency response",
                  progress: 90,
                  tags: ["Thermal", "Emergency", "Rescue"],
                  status: "Testing",
                },
              ].map((project, index) => (
                <div key={index} className="p-4 border border-border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-medium text-foreground">{project.title}</h3>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </div>
                    <Badge variant="secondary">{project.status}</Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full bg-transparent">
                View All Projects
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          {/* Upcoming Sessions */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-playfair">Upcoming Sessions</CardTitle>
              <CardDescription>Your scheduled mentorship meetings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  mentor: "Prof. Priya Sharma",
                  topic: "AI Navigation Systems",
                  time: "Today, 2:00 PM",
                  avatar: "PS",
                },
                {
                  mentor: "Dr. Rajesh Kumar",
                  topic: "Drone Regulations",
                  time: "Tomorrow, 10:00 AM",
                  avatar: "RK",
                },
                {
                  mentor: "Prof. Anita Singh",
                  topic: "Battery Optimization",
                  time: "Friday, 3:00 PM",
                  avatar: "AS",
                },
              ].map((session, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">{session.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{session.mentor}</p>
                    <p className="text-xs text-muted-foreground truncate">{session.topic}</p>
                    <div className="flex items-center mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground mr-1" />
                      <span className="text-xs text-muted-foreground">{session.time}</span>
                    </div>
                  </div>
                </div>
              ))}

              <Button variant="outline" size="sm" className="w-full bg-transparent">
                View All Sessions
              </Button>
            </CardContent>
          </Card>

          {/* Company Interests */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-playfair">Company Interests</CardTitle>
              <CardDescription>Companies interested in your work</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  company: "DroneWorks India",
                  project: "Delivery Drone",
                  rating: 5,
                },
                {
                  company: "AeroTech Solutions",
                  project: "Agricultural System",
                  rating: 4,
                },
                {
                  company: "SkyVision Labs",
                  project: "Search & Rescue",
                  rating: 5,
                },
              ].map((interest, index) => (
                <div key={index} className="p-3 border border-border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{interest.company}</p>
                    <div className="flex items-center">
                      {[...Array(interest.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Interested in: {interest.project}</p>
                </div>
              ))}

              <Button variant="outline" size="sm" className="w-full bg-transparent">
                View All Interests
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
