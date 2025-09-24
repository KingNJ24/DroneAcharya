"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProjectCard } from "@/components/dashboard/project-card"
import { UploadProjectModal } from "@/components/dashboard/upload-project-modal"
import { Search, Filter, Grid, List, Plus } from "lucide-react"

// Mock project data
const projects = [
  {
    id: 1,
    title: "Autonomous Delivery Drone",
    description: "AI-powered navigation system for urban delivery with obstacle avoidance and route optimization.",
    owner: "Arjun Reddy",
    ownerRole: "student",
    ownerAvatar: "AR",
    tags: ["AI", "Navigation", "Delivery", "Autonomous"],
    image: "/autonomous-delivery-drone.png",
    likes: 24,
    comments: 8,
    createdAt: "2 days ago",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Agricultural Monitoring System",
    description: "IoT-enabled drone system for real-time crop health monitoring and precision agriculture.",
    owner: "Prof. Priya Sharma",
    ownerRole: "professor",
    ownerAvatar: "PS",
    tags: ["IoT", "Agriculture", "Sensors", "Monitoring"],
    image: "/agricultural-drone-monitoring.png",
    likes: 18,
    comments: 12,
    createdAt: "1 week ago",
    status: "Completed",
  },
  {
    id: 3,
    title: "Search & Rescue Drone",
    description: "Thermal imaging and GPS tracking system for emergency response and disaster management.",
    owner: "DroneWorks India",
    ownerRole: "company",
    ownerAvatar: "DW",
    tags: ["Thermal", "Emergency", "Rescue", "GPS"],
    image: "/search-rescue-drone-thermal-imaging.png",
    likes: 32,
    comments: 15,
    createdAt: "3 days ago",
    status: "Testing",
  },
  {
    id: 4,
    title: "Weather Monitoring Drone",
    description: "High-altitude weather data collection system with advanced meteorological sensors.",
    owner: "Sneha Patel",
    ownerRole: "student",
    ownerAvatar: "SP",
    tags: ["Weather", "Sensors", "Data", "Meteorology"],
    image: "/weather-monitoring-drone-sensors.png",
    likes: 15,
    comments: 6,
    createdAt: "5 days ago",
    status: "Development",
  },
  {
    id: 5,
    title: "Swarm Intelligence Research",
    description: "Multi-drone coordination system using swarm intelligence algorithms for complex tasks.",
    owner: "Dr. Rajesh Kumar",
    ownerRole: "professor",
    ownerAvatar: "RK",
    tags: ["Swarm", "AI", "Coordination", "Research"],
    image: "/drone-swarm-intelligence-coordination.png",
    likes: 28,
    comments: 20,
    createdAt: "1 week ago",
    status: "Research",
  },
  {
    id: 6,
    title: "Inspection Drone for Infrastructure",
    description: "Automated infrastructure inspection system for bridges, buildings, and power lines.",
    owner: "AeroTech Solutions",
    ownerRole: "company",
    ownerAvatar: "AT",
    tags: ["Inspection", "Infrastructure", "Automation", "Safety"],
    image: "/infrastructure-inspection-drone.png",
    likes: 21,
    comments: 9,
    createdAt: "4 days ago",
    status: "In Progress",
  },
]

const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)))

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.owner.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRole = selectedRole === "all" || project.ownerRole === selectedRole

    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => project.tags.includes(tag))

    return matchesSearch && matchesRole && matchesTags
  })

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair font-bold text-3xl text-foreground">Project Hub</h1>
          <p className="text-muted-foreground">Discover and share innovative drone projects</p>
        </div>
        <Button onClick={() => setIsUploadModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Upload Project
        </Button>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Search and View Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects, owners, or descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>

          <Select value={selectedRole} onValueChange={setSelectedRole}>
            <SelectTrigger className="w-48 bg-background">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="student">Students</SelectItem>
              <SelectItem value="professor">Professors</SelectItem>
              <SelectItem value="company">Companies</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center border border-border rounded-lg">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Filter by tags:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/80 transition-colors"
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Badge>
            ))}
            {selectedTags.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedTags([])} className="h-6 px-2 text-xs">
                Clear filters
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      {/* Projects Grid/List */}
      <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} viewMode={viewMode} />
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-medium text-foreground mb-2">No projects found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search criteria or filters</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("")
              setSelectedRole("all")
              setSelectedTags([])
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}

      {/* Upload Project Modal */}
      <UploadProjectModal open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen} />
    </div>
  )
}
