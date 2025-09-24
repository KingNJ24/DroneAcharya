import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Heart, MessageCircle, Users, GraduationCap, Building } from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  owner: string
  ownerRole: "student" | "professor" | "company"
  ownerAvatar: string
  tags: string[]
  image: string
  likes: number
  comments: number
  createdAt: string
  status: string
}

interface ProjectCardProps {
  project: Project
  viewMode: "grid" | "list"
}

export function ProjectCard({ project, viewMode }: ProjectCardProps) {
  const getRoleIcon = (role: string) => {
    switch (role) {
      case "student":
        return <Users className="h-3 w-3" />
      case "professor":
        return <GraduationCap className="h-3 w-3" />
      case "company":
        return <Building className="h-3 w-3" />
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

  if (viewMode === "list") {
    return (
      <Card className="border-border hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex gap-6">
            <div className="w-32 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <Link href={`/dashboard/projects/${project.id}`}>
                    <h3 className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>
                <Badge variant="secondary">{project.status}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {project.ownerAvatar}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-foreground">{project.owner}</span>
                    <Badge variant="outline" className={`text-xs ${getRoleColor(project.ownerRole)}`}>
                      <div className="flex items-center space-x-1">
                        {getRoleIcon(project.ownerRole)}
                        <span className="capitalize">{project.ownerRole}</span>
                      </div>
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{project.createdAt}</span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Heart className="h-4 w-4" />
                    <span>{project.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{project.comments}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {project.tags.slice(0, 4).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {project.tags.length > 4 && (
                  <Badge variant="outline" className="text-xs">
                    +{project.tags.length - 4}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border hover:shadow-lg transition-shadow group">
      <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <Link href={`/dashboard/projects/${project.id}`}>
            <CardTitle className="font-playfair text-lg hover:text-primary transition-colors cursor-pointer line-clamp-1">
              {project.title}
            </CardTitle>
          </Link>
          <Badge variant="secondary" className="ml-2 flex-shrink-0">
            {project.status}
          </Badge>
        </div>

        <CardDescription className="line-clamp-2">{project.description}</CardDescription>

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
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs bg-primary/10 text-primary">{project.ownerAvatar}</AvatarFallback>
            </Avatar>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-foreground">{project.owner}</span>
              <Badge variant="outline" className={`text-xs ${getRoleColor(project.ownerRole)}`}>
                <div className="flex items-center space-x-1">
                  {getRoleIcon(project.ownerRole)}
                  <span className="capitalize">{project.ownerRole}</span>
                </div>
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Heart className="h-4 w-4" />
              <span>{project.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="h-4 w-4" />
              <span>{project.comments}</span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">{project.createdAt}</span>
        </div>
      </CardContent>
    </Card>
  )
}
