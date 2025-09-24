"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { CommentSection } from "@/components/dashboard/comment-section"
import { Users, GraduationCap, Building, Play, ImageIcon } from "lucide-react"

interface ProjectTabsProps {
  project: any // In a real app, this would be a proper type
}

export function ProjectTabs({ project }: ProjectTabsProps) {
  const [activeTab, setActiveTab] = useState("overview")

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
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="comments">Comments ({project.comments.length})</TabsTrigger>
        <TabsTrigger value="contributors">Contributors ({project.contributors.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        {/* Project Media */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-playfair">Project Media</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.media?.map((item: any, index: number) => (
                <div key={index} className="space-y-2">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden relative group">
                    {item.type === "image" ? (
                      <img
                        src={item.url || "/placeholder.svg"}
                        alt={item.caption}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <Play className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.type === "image" ? <ImageIcon className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.caption}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Description */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-playfair">Project Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <div className="whitespace-pre-line text-foreground">{project.fullDescription}</div>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        {project.progress && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-playfair">Project Progress</CardTitle>
              <CardDescription>Current development status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-3" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-foreground">75%</p>
                    <p className="text-xs text-muted-foreground">Development</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-foreground">60%</p>
                    <p className="text-xs text-muted-foreground">Testing</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-foreground">40%</p>
                    <p className="text-xs text-muted-foreground">Documentation</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-foreground">20%</p>
                    <p className="text-xs text-muted-foreground">Deployment</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Owner Bio */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-playfair">About the Creator</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-primary/10 text-primary">{project.ownerAvatar}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-foreground">{project.owner}</span>
                  <Badge variant="outline" className={getRoleColor(project.ownerRole)}>
                    <div className="flex items-center space-x-1">
                      {getRoleIcon(project.ownerRole)}
                      <span className="capitalize">{project.ownerRole}</span>
                    </div>
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{project.ownerBio}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="comments">
        <CommentSection comments={project.comments} projectId={project.id} />
      </TabsContent>

      <TabsContent value="contributors" className="space-y-6">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-playfair">Project Contributors</CardTitle>
            <CardDescription>People who have contributed to this project</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {project.contributors.map((contributor: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary">{contributor.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-foreground">{contributor.name}</span>
                        <Badge variant="outline" className={getRoleColor(contributor.role)}>
                          <div className="flex items-center space-x-1">
                            {getRoleIcon(contributor.role)}
                            <span className="capitalize">{contributor.role}</span>
                          </div>
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{contributor.contribution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
