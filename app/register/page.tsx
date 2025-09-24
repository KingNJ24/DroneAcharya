"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Bone as Drone, ArrowLeft, Users, GraduationCap, Building } from "lucide-react"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    organization: "",
    bio: "",
    agreeToTerms: false,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!")
      setIsLoading(false)
      return
    }

    // Simulate registration process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    console.log("Registration attempt:", formData)
    setIsLoading(false)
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

  const getRoleDescription = (role: string) => {
    switch (role) {
      case "student":
        return "Showcase projects, find mentors, and connect with companies"
      case "professor":
        return "Mentor students, share expertise, and collaborate on research"
      case "company":
        return "Discover talent, post opportunities, and partner with academia"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2">
            <Drone className="h-8 w-8 text-primary" />
            <span className="font-playfair font-bold text-2xl text-foreground">Dron-a-charya</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-playfair font-bold text-2xl text-foreground">Join the Community</h1>
            <p className="text-muted-foreground">Create your account to start innovating</p>
          </div>
        </div>

        {/* Registration Form */}
        <Card className="border-border shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="font-playfair text-xl">Create Account</CardTitle>
            <CardDescription>Fill in your details to get started with Dron-a-charya</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    className="bg-background"
                  />
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                    className="bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                    className="bg-background"
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)} required>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Student</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="professor">
                      <div className="flex items-center space-x-2">
                        <GraduationCap className="h-4 w-4" />
                        <span>Professor</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="company">
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4" />
                        <span>Company</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {formData.role && (
                  <div className="flex items-center space-x-2 p-3 bg-accent/10 rounded-lg">
                    {getRoleIcon(formData.role)}
                    <p className="text-sm text-muted-foreground">{getRoleDescription(formData.role)}</p>
                  </div>
                )}
              </div>

              {/* Organization */}
              <div className="space-y-2">
                <Label htmlFor="organization">
                  {formData.role === "student"
                    ? "University/College"
                    : formData.role === "professor"
                      ? "Institution"
                      : formData.role === "company"
                        ? "Company Name"
                        : "Organization"}
                </Label>
                <Input
                  id="organization"
                  type="text"
                  placeholder={
                    formData.role === "student"
                      ? "e.g., IIT Delhi"
                      : formData.role === "professor"
                        ? "e.g., Indian Institute of Science"
                        : formData.role === "company"
                          ? "e.g., DroneWorks India"
                          : "Enter organization name"
                  }
                  value={formData.organization}
                  onChange={(e) => handleInputChange("organization", e.target.value)}
                  required
                  className="bg-background"
                />
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <Label htmlFor="bio">Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself and your interests in drone technology..."
                  value={formData.bio}
                  onChange={(e) => handleInputChange("bio", e.target.value)}
                  className="bg-background min-h-[80px]"
                />
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                  required
                />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary hover:text-primary/80 transition-colors">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary hover:text-primary/80 transition-colors">
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading || !formData.agreeToTerms}>
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Role Benefits */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="border-border bg-card/50 text-center">
            <CardContent className="pt-6">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-medium text-foreground mb-1">Students</h3>
              <p className="text-xs text-muted-foreground">Showcase projects & find opportunities</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 text-center">
            <CardContent className="pt-6">
              <GraduationCap className="h-8 w-8 text-accent mx-auto mb-2" />
              <h3 className="font-medium text-foreground mb-1">Professors</h3>
              <p className="text-xs text-muted-foreground">Mentor & collaborate on research</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 text-center">
            <CardContent className="pt-6">
              <Building className="h-8 w-8 text-secondary mx-auto mb-2" />
              <h3 className="font-medium text-foreground mb-1">Companies</h3>
              <p className="text-xs text-muted-foreground">Discover talent & post opportunities</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
