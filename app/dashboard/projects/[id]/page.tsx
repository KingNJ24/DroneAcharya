import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ProjectTabs } from "@/components/dashboard/project-tabs"
import {
  ArrowLeft,
  Heart,
  Share2,
  Bookmark,
  ExternalLink,
  Github,
  Play,
  Users,
  GraduationCap,
  Building,
} from "lucide-react"

// Mock project data - in a real app, this would come from an API
const projects = [
  {
    id: 1,
    title: "Autonomous Delivery Drone",
    description:
      "AI-powered navigation system for urban delivery with obstacle avoidance and route optimization. This project focuses on developing a fully autonomous drone capable of navigating complex urban environments while delivering packages safely and efficiently.",
    fullDescription: `This project represents a significant advancement in autonomous drone technology, specifically designed for urban delivery applications. The system incorporates cutting-edge AI algorithms for real-time obstacle detection and avoidance, ensuring safe navigation through complex cityscapes.

Key Features:
• Advanced computer vision for obstacle detection
• Machine learning-based route optimization
• Real-time weather adaptation
• Secure package handling mechanisms
• Integration with existing delivery infrastructure

The drone utilizes a combination of LiDAR, cameras, and GPS sensors to create a comprehensive understanding of its environment. The AI system processes this data in real-time to make split-second decisions about navigation and safety.

Technical Specifications:
• Flight time: 45 minutes
• Payload capacity: 5kg
• Operating range: 15km
• Weather resistance: IP65 rating
• Communication: 4G/5G connectivity`,
    owner: "Arjun Reddy",
    ownerRole: "student",
    ownerAvatar: "AR",
    ownerBio:
      "Final year Computer Science student at IIT Delhi, specializing in AI and robotics. Passionate about autonomous systems and their real-world applications.",
    tags: ["AI", "Navigation", "Delivery", "Autonomous", "Computer Vision", "Machine Learning"],
    image: "/autonomous-delivery-drone.png",
    media: [
      { type: "image", url: "/autonomous-delivery-drone.png", caption: "Main drone prototype" },
      { type: "image", url: "/drone-navigation-system.png", caption: "Navigation interface" },
      { type: "video", url: "https://youtube.com/watch?v=demo", caption: "Flight demonstration" },
    ],
    likes: 24,
    comments: 8,
    bookmarks: 12,
    createdAt: "2 days ago",
    updatedAt: "1 day ago",
    status: "In Progress",
    progress: 75,
    githubUrl: "https://github.com/arjunreddy/autonomous-delivery-drone",
    demoUrl: "https://drone-demo.vercel.app",
    videoUrl: "https://youtube.com/watch?v=demo",
    contributors: [
      { name: "Arjun Reddy", role: "student", avatar: "AR", contribution: "Lead Developer" },
      { name: "Prof. Priya Sharma", role: "professor", avatar: "PS", contribution: "Technical Advisor" },
      { name: "Sneha Patel", role: "student", avatar: "SP", contribution: "AI Algorithm Development" },
    ],
    comments: [
      {
        id: 1,
        author: "Prof. Priya Sharma",
        authorRole: "professor",
        authorAvatar: "PS",
        content:
          "Excellent work on the obstacle avoidance algorithm! Have you considered implementing SLAM for better localization in GPS-denied environments?",
        timestamp: "2 hours ago",
        likes: 5,
        replies: [
          {
            id: 2,
            author: "Arjun Reddy",
            authorRole: "student",
            authorAvatar: "AR",
            content:
              "Thank you for the suggestion! We're actually working on integrating visual SLAM as a backup system. The preliminary results look promising.",
            timestamp: "1 hour ago",
            likes: 2,
          },
        ],
      },
      {
        id: 3,
        author: "DroneWorks India",
        authorRole: "company",
        authorAvatar: "DW",
        content:
          "This project has great commercial potential. We'd be interested in discussing partnership opportunities. Please reach out to us!",
        timestamp: "1 day ago",
        likes: 8,
        replies: [],
      },
      {
        id: 4,
        author: "Rajesh Kumar",
        authorRole: "student",
        authorAvatar: "RK",
        content: "How are you handling the battery optimization? Urban delivery requires efficient power management.",
        timestamp: "1 day ago",
        likes: 3,
        replies: [],
      },
    ],
  },
]

interface ProjectDetailPageProps {
  params: {
    id: string
  }
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projects.find((p) => p.id === Number.parseInt(params.id))

  if (!project) {
    notFound()
  }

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

  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/projects">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
        </Link>
      </div>

      {/* Project Header */}
      <div className="space-y-6">
        {/* Title and Actions */}
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="font-playfair font-bold text-3xl text-foreground">{project.title}</h1>
            <p className="text-lg text-muted-foreground">{project.description}</p>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              {project.likes}
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="h-4 w-4 mr-2" />
              {project.bookmarks}
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Project Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary">{project.ownerAvatar}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-foreground">{project.owner}</span>
                  <Badge variant="outline" className={getRoleColor(project.ownerRole)}>
                    <div className="flex items-center space-x-1">
                      {getRoleIcon(project.ownerRole)}
                      <span className="capitalize">{project.ownerRole}</span>
                    </div>
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Created {project.createdAt} • Updated {project.updatedAt}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Badge variant="secondary">{project.status}</Badge>
            {project.githubUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  Code
                </a>
              </Button>
            )}
            {project.demoUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Demo
                </a>
              </Button>
            )}
            {project.videoUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                  <Play className="h-4 w-4 mr-2" />
                  Video
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <ProjectTabs project={project} />
    </div>
  )
}
