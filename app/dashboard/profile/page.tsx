"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Edit3,
  Save,
  X,
  MapPin,
  Calendar,
  Mail,
  Phone,
  Globe,
  Github,
  Linkedin,
  Users,
  GraduationCap,
  Building,
  Heart,
  MessageCircle,
  Eye,
} from "lucide-react"

// Mock user data - in a real app, this would come from an API
const userData = {
  id: 1,
  name: "Arjun Reddy",
  email: "arjun.reddy@iitdelhi.ac.in",
  role: "student",
  avatar: "AR",
  bio: "Final year Computer Science student at IIT Delhi, specializing in AI and robotics. Passionate about autonomous systems and their real-world applications in solving real-world problems.",
  location: "New Delhi, India",
  joinedDate: "January 2024",
  phone: "+91 98765 43210",
  website: "https://arjunreddy.dev",
  github: "https://github.com/arjunreddy",
  linkedin: "https://linkedin.com/in/arjunreddy",
  organization: "Indian Institute of Technology Delhi",
  department: "Computer Science & Engineering",
  year: "4th Year",
  interests: ["Artificial Intelligence", "Robotics", "Autonomous Systems", "Computer Vision", "Machine Learning"],
  skills: ["Python", "TensorFlow", "ROS", "OpenCV", "React", "Node.js"],
  stats: {
    projects: 5,
    likes: 142,
    comments: 89,
    views: 2340,
  },
}

// Mock user projects
const userProjects = [
  {
    id: 1,
    title: "Autonomous Delivery Drone",
    description: "AI-powered navigation system for urban delivery with obstacle avoidance and route optimization.",
    image: "/autonomous-delivery-drone.png",
    tags: ["AI", "Navigation", "Delivery", "Autonomous"],
    likes: 24,
    comments: 8,
    views: 156,
    status: "In Progress",
    createdAt: "2 days ago",
  },
  {
    id: 2,
    title: "Smart Traffic Management",
    description: "IoT-based traffic light optimization system using real-time vehicle detection.",
    image: "/smart-traffic-management.png",
    tags: ["IoT", "Traffic", "Smart City", "Computer Vision"],
    likes: 18,
    comments: 12,
    views: 203,
    status: "Completed",
    createdAt: "1 week ago",
  },
  {
    id: 3,
    title: "Agricultural Monitoring Drone",
    description: "Precision agriculture solution for crop health monitoring using multispectral imaging.",
    image: "/agricultural-drone-monitoring.png",
    tags: ["Agriculture", "Drones", "Monitoring", "Precision Farming"],
    likes: 31,
    comments: 15,
    views: 287,
    status: "In Progress",
    createdAt: "2 weeks ago",
  },
]

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [editedData, setEditedData] = useState(userData)

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "student":
        return <Users className="h-4 w-4" />
      case "professor":
        return <GraduationCap className="h-4 w-4" />
      case "company":
        return <Building className="h-4 w-4" />
      default:
        return null
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "student":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "professor":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "company":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const handleSave = () => {
    // In a real app, this would make an API call to update the user data
    console.log("Saving profile data:", editedData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedData(userData)
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="border-border">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl">{userData.avatar}</AvatarFallback>
              </Avatar>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="font-playfair font-bold text-2xl text-foreground">{userData.name}</h1>
                    <Badge variant="outline" className={getRoleColor(userData.role)}>
                      <div className="flex items-center space-x-1">
                        {getRoleIcon(userData.role)}
                        <span className="capitalize">{userData.role}</span>
                      </div>
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-3">{userData.bio}</p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{userData.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {userData.joinedDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Button variant={isEditing ? "ghost" : "outline"} onClick={() => setIsEditing(!isEditing)}>
              <Edit3 className="h-4 w-4 mr-2" />
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{userData.stats.projects}</p>
              <p className="text-sm text-muted-foreground">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{userData.stats.likes}</p>
              <p className="text-sm text-muted-foreground">Likes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{userData.stats.comments}</p>
              <p className="text-sm text-muted-foreground">Comments</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{userData.stats.views}</p>
              <p className="text-sm text-muted-foreground">Views</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="projects">My Projects</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userProjects.map((project) => (
              <Card key={project.id} className="border-border hover:shadow-md transition-shadow">
                <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-foreground line-clamp-1">{project.title}</h3>
                      <Badge variant={project.status === "Completed" ? "default" : "secondary"} className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Heart className="h-3 w-3" />
                          <span>{project.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="h-3 w-3" />
                          <span>{project.comments}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="h-3 w-3" />
                          <span>{project.views}</span>
                        </div>
                      </div>
                      <span>{project.createdAt}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="about" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-playfair">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{userData.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{userData.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a href={userData.website} className="text-sm text-primary hover:underline">
                    {userData.website}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Github className="h-4 w-4 text-muted-foreground" />
                  <a href={userData.github} className="text-sm text-primary hover:underline">
                    GitHub Profile
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Linkedin className="h-4 w-4 text-muted-foreground" />
                  <a href={userData.linkedin} className="text-sm text-primary hover:underline">
                    LinkedIn Profile
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-playfair">Academic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Organization</Label>
                  <p className="text-sm">{userData.organization}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Department</Label>
                  <p className="text-sm">{userData.department}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Year</Label>
                  <p className="text-sm">{userData.year}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-playfair">Interests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.interests.map((interest) => (
                    <Badge key={interest} variant="secondary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-playfair">Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {isEditing ? (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-playfair">Edit Profile</CardTitle>
                <CardDescription>Update your profile information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={editedData.name}
                      onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editedData.email}
                      onChange={(e) => setEditedData({ ...editedData, email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={editedData.bio}
                    onChange={(e) => setEditedData({ ...editedData, bio: e.target.value })}
                    className="min-h-[100px]"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={editedData.location}
                      onChange={(e) => setEditedData({ ...editedData, location: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={editedData.phone}
                      onChange={(e) => setEditedData({ ...editedData, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Button onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button variant="ghost" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="font-playfair">Profile Settings</CardTitle>
                <CardDescription>Manage your account settings and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => setIsEditing(true)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit Profile Information
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
