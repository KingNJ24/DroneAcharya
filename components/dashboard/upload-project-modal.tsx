"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Upload, Plus } from "lucide-react"

interface UploadProjectModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const availableTags = [
  "AI",
  "Navigation",
  "Delivery",
  "Autonomous",
  "IoT",
  "Agriculture",
  "Sensors",
  "Monitoring",
  "Thermal",
  "Emergency",
  "Rescue",
  "GPS",
  "Weather",
  "Data",
  "Meteorology",
  "Swarm",
  "Coordination",
  "Research",
  "Inspection",
  "Infrastructure",
  "Automation",
  "Safety",
  "Computer Vision",
  "Machine Learning",
  "Robotics",
]

export function UploadProjectModal({ open, onOpenChange }: UploadProjectModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "",
    tags: [] as string[],
    newTag: "",
    githubUrl: "",
    demoUrl: "",
    videoUrl: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tag],
        newTag: "",
      }))
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate upload process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("Project upload:", formData)

    // Reset form and close modal
    setFormData({
      title: "",
      description: "",
      status: "",
      tags: [],
      newTag: "",
      githubUrl: "",
      demoUrl: "",
      videoUrl: "",
    })
    setIsSubmitting(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-playfair text-xl">Upload New Project</DialogTitle>
          <DialogDescription>Share your drone innovation project with the community</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title *</Label>
              <Input
                id="title"
                placeholder="Enter your project title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                required
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe your project, its goals, and key features..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                required
                className="bg-background min-h-[100px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Project Status *</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)} required>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select project status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="development">Development</SelectItem>
                  <SelectItem value="testing">Testing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-4">
            <Label>Tags</Label>

            {/* Selected Tags */}
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <Badge key={tag} variant="default" className="flex items-center gap-1">
                    {tag}
                    <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => removeTag(tag)} />
                  </Badge>
                ))}
              </div>
            )}

            {/* Add New Tag */}
            <div className="flex gap-2">
              <Input
                placeholder="Add a tag..."
                value={formData.newTag}
                onChange={(e) => handleInputChange("newTag", e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    addTag(formData.newTag)
                  }
                }}
                className="bg-background"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => addTag(formData.newTag)}
                disabled={!formData.newTag}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Suggested Tags */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Suggested tags:</p>
              <div className="flex flex-wrap gap-2">
                {availableTags
                  .filter((tag) => !formData.tags.includes(tag))
                  .slice(0, 10)
                  .map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() => addTag(tag)}
                    >
                      {tag}
                    </Badge>
                  ))}
              </div>
            </div>
          </div>

          {/* Media Upload */}
          <div className="space-y-4">
            <Label>Project Media</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-2">Drag and drop images or videos, or click to browse</p>
              <Button type="button" variant="outline" size="sm">
                Choose Files
              </Button>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <Label>Project Links (Optional)</Label>

            <div className="space-y-2">
              <Label htmlFor="githubUrl" className="text-sm">
                GitHub Repository
              </Label>
              <Input
                id="githubUrl"
                placeholder="https://github.com/username/project"
                value={formData.githubUrl}
                onChange={(e) => handleInputChange("githubUrl", e.target.value)}
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="demoUrl" className="text-sm">
                Live Demo
              </Label>
              <Input
                id="demoUrl"
                placeholder="https://your-demo-url.com"
                value={formData.demoUrl}
                onChange={(e) => handleInputChange("demoUrl", e.target.value)}
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="videoUrl" className="text-sm">
                Demo Video
              </Label>
              <Input
                id="videoUrl"
                placeholder="https://youtube.com/watch?v=..."
                value={formData.videoUrl}
                onChange={(e) => handleInputChange("videoUrl", e.target.value)}
                className="bg-background"
              />
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-border">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Uploading..." : "Upload Project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
