"use client";


import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProjectCard } from "@/components/dashboard/project-card";
import { UploadProjectModal } from "@/components/dashboard/upload-project-modal";
import { Search, Filter, Grid, List, Star, Users, GitBranch, Plus } from "lucide-react";

// Simulate getting the current user's role (in real app, get from auth/session)
const getInitialRole = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('role') || 'student';
  }
  return 'student';
};

export default function ProjectHubPage() {
  // Use mock data for now (replace with backend fetch in real app)
  const projects = [
    {
      id: 1,
      title: "Autonomous Delivery Drone",
      description: "AI-powered navigation system for urban delivery with obstacle avoidance and route optimization.",
      owner: "Arjun Reddy",
      ownerRole: "student" as "student",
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
      ownerRole: "professor" as "professor",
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
      ownerRole: "company" as "company",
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
      ownerRole: "student" as "student",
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
      ownerRole: "professor" as "professor",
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
      ownerRole: "company" as "company",
      ownerAvatar: "AT",
      tags: ["Inspection", "Infrastructure", "Automation", "Safety"],
      image: "/infrastructure-inspection-drone.png",
      likes: 21,
      comments: 9,
      createdAt: "4 days ago",
      status: "In Progress",
    },
  ];

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [uploadOpen, setUploadOpen] = useState(false);
  // Simulate user role (admin can switch roles)
  const [role, setRole] = useState(getInitialRole());

  // For demo: if admin, allow switching roles
  const isAdmin = typeof window !== 'undefined' && localStorage.getItem('email') === 'admin@admin.com';

  // Role filter removed: role is set at signup and not needed here.
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.owner.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => project.tags.includes(tag));
    return matchesSearch && matchesTags;
  });


  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  return (
    <div className="space-y-8 min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#e0e7ef] to-[#f1f5f9] pb-16">
      {/* Header and Stats */}
      {/* Admin role switcher */}
      {isAdmin && (
        <div className="flex items-center gap-4 mb-2">
          <span className="font-semibold text-primary">Admin Role Switcher:</span>
          <select
            value={role}
            onChange={e => {
              setRole(e.target.value);
              localStorage.setItem('role', e.target.value);
            }}
            className="rounded-lg border px-3 py-1 bg-white text-primary font-semibold shadow"
          >
            <option value="student">Student</option>
            <option value="professor">Professor</option>
            <option value="company">Company</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      )}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl px-6 py-6 border border-[#e5e7eb] mt-4">
        <div>
          <h1 className="font-playfair font-bold text-3xl text-foreground flex items-center gap-2">
            <GitBranch className="h-7 w-7 text-primary" /> Project Hub
          </h1>
          <p className="text-muted-foreground">A collaborative space for drone innovation. Upload, share, and discover drone projects.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-100 to-yellow-50 px-5 py-3 rounded-xl shadow border border-yellow-200">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="font-semibold">{projects.reduce((acc, p) => acc + p.likes, 0)}</span>
            <span className="text-xs text-muted-foreground">Stars</span>
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-blue-100 to-blue-50 px-5 py-3 rounded-xl shadow border border-blue-200">
            <Users className="h-4 w-4 text-blue-400" />
            <span className="font-semibold">6</span>
            <span className="text-xs text-muted-foreground">Contributors</span>
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-green-100 to-green-50 px-5 py-3 rounded-xl shadow border border-green-200">
            <GitBranch className="h-4 w-4 text-green-400" />
            <span className="font-semibold">{projects.length}</span>
            <span className="text-xs text-muted-foreground">Projects</span>
          </div>
        </div>
        <Button onClick={() => setUploadOpen(true)} className="h-14 text-lg font-bold px-8 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 text-white shadow-xl border-0 hover:scale-105 hover:from-indigo-500 hover:to-purple-500 transition-transform duration-200" size="lg">
          <Plus className="h-6 w-6 mr-2" /> Upload Project
        </Button>
      </div>

      {/* Role-based Feature Panel */}
      <div className="mb-6">
        {role === 'student' && (
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-6 mb-2 shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-in fade-in slide-in-from-top-2">
            <div>
              <h2 className="font-display text-xl font-bold text-blue-900 mb-1">Student Features</h2>
              <ul className="list-disc pl-5 text-blue-900 space-y-1">
                <li>Browse and join drone projects</li>
                <li>Request mentorship from professors</li>
                <li>Contribute code, ideas, and comments</li>
                <li>Apply to company gigs and internships</li>
              </ul>
            </div>
          </div>
        )}
        {role === 'professor' && (
          <div className="rounded-xl bg-purple-50 border border-purple-200 p-6 mb-2 shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-in fade-in slide-in-from-top-2">
            <div>
              <h2 className="font-display text-xl font-bold text-purple-900 mb-1">Professor Features</h2>
              <ul className="list-disc pl-5 text-purple-900 space-y-1">
                <li>Mentor students and review requests</li>
                <li>Create and manage research projects</li>
                <li>Contribute to any project</li>
                <li>Review and approve student contributions</li>
              </ul>
            </div>
          </div>
        )}
        {role === 'company' && (
          <div className="rounded-xl bg-green-50 border border-green-200 p-6 mb-2 shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-in fade-in slide-in-from-top-2">
            <div>
              <h2 className="font-display text-xl font-bold text-green-900 mb-1">Company Features</h2>
              <ul className="list-disc pl-5 text-green-900 space-y-1">
                <li>Post gigs, internships, and jobs</li>
                <li>Publish company projects and request contributions</li>
                <li>Browse student and professor profiles</li>
                <li>Invite users to contribute or apply</li>
              </ul>
            </div>
          </div>
        )}
        {role === 'admin' && (
          <div className="rounded-xl bg-gray-100 border border-gray-300 p-6 mb-2 shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-in fade-in slide-in-from-top-2">
            <div>
              <h2 className="font-display text-xl font-bold text-gray-900 mb-1">Admin Features</h2>
              <ul className="list-disc pl-5 text-gray-900 space-y-1">
                <li>Switch between all roles to test features</li>
                <li>Moderate content and manage users</li>
                <li>Approve or ban projects and users</li>
                <li>Full access to all platform features</li>
              </ul>
            </div>
          </div>
        )}
      </div>
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects, owners, or descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-white/80 border-2 border-[#e0e7ef] rounded-xl shadow focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-lg"
            />
          </div>
          {/* Role filter removed: role is set at signup and not needed here. */}
          <div className="flex items-center border-2 border-[#e0e7ef] rounded-xl shadow bg-white/80">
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
            <span className="text-base font-semibold text-foreground">Filter by tags:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 rounded-full text-base font-medium shadow-sm border border-[#e0e7ef] ${selectedTags.includes(tag) ? 'bg-blue-100 text-blue-800' : 'bg-white/80 text-gray-700 hover:bg-blue-50'}`}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Badge>
            ))}
            {selectedTags.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedTags([])} className="h-7 px-3 text-sm font-semibold">
                Clear filters
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mt-2 mb-2">
        <p className="text-base text-muted-foreground font-medium">
          Showing <span className="font-bold text-primary">{filteredProjects.length}</span> of <span className="font-bold text-primary">{projects.length}</span> projects
        </p>
      </div>


      {/* Projects List/Grid (no category grouping) */}
      <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6" : "space-y-6 mt-6"}>
        {filteredProjects.map((project) => (
          <div key={project.id} className="transition-transform duration-200 hover:scale-[1.025]">
            <ProjectCard project={project} viewMode={viewMode} />
          </div>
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
              setSearchQuery("");
              setSelectedTags([]);
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}

      {/* Upload Project Modal */}
      <UploadProjectModal open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
