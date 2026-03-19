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

  const router = require('next/navigation').useRouter();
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
    router.push("/project-hub")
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-gray-300 hover:text-white transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2">
            <Drone className="h-10 w-10 text-blue-400" />
            <span className="font-playfair font-bold text-3xl text-white">Dron-a-charya</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-playfair font-bold text-4xl text-white">Join the Community</h1>
            <p className="text-gray-300 text-lg">Create your account to start innovating with drone technology</p>
          </div>
        </div>

        {/* Registration Form */}
        <Card className="border-gray-700 bg-gray-800/50 backdrop-blur-sm shadow-2xl">
          <CardHeader className="space-y-2 pb-6">
            <CardTitle className="font-playfair text-2xl text-white">Create Account</CardTitle>
            <CardDescription className="text-gray-300">Fill in your details to get started with Dron-a-charya</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-200">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-200">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-200">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                    className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-gray-200">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                    className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-gray-200">Role</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)} required>
                  <SelectTrigger className="bg-gray-900/50 border-gray-600 text-white focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="student" className="text-white focus:bg-gray-700">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Student</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="professor" className="text-white focus:bg-gray-700">
                      <div className="flex items-center space-x-2">
                        <GraduationCap className="h-4 w-4" />
                        <span>Professor</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="company" className="text-white focus:bg-gray-700">
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4" />
                        <span>Company</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {formData.role && (
                  <div className="mt-4 p-4 rounded-lg bg-blue-900/30 border border-blue-700 text-blue-100 animate-in fade-in slide-in-from-top-2">
                    {formData.role === "student" && (
                      <ul className="list-disc pl-5 space-y-1 text-base">
                        <li>Showcase your drone projects</li>
                        <li>Find and connect with mentors</li>
                        <li>Join competitions and hackathons</li>
                        <li>Collaborate with peers and companies</li>
                      </ul>
                    )}
                    {formData.role === "professor" && (
                      <ul className="list-disc pl-5 space-y-1 text-base">
                        <li>Mentor students and review projects</li>
                        <li>Post research opportunities</li>
                        <li>Collaborate with industry partners</li>
                        <li>Build your academic profile</li>
                      </ul>
                    )}
                    {formData.role === "company" && (
                      <ul className="list-disc pl-5 space-y-1 text-base">
                        <li>Discover top student talent</li>
                        <li>Post internships and job opportunities</li>
                        <li>Sponsor challenges and hackathons</li>
                        <li>Connect with academic mentors</li>
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Organization */}
              <div className="space-y-2">
                <Label htmlFor="organization" className="text-gray-200">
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
                  className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <Label htmlFor="bio" className="text-gray-200">Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself and your interests in drone technology..."
                  value={formData.bio}
                  onChange={(e) => handleInputChange("bio", e.target.value)}
                  className="bg-gray-900/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500 min-h-[100px] resize-none"
                />
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start space-x-3 p-4 bg-gray-900/30 rounded-lg border border-gray-700">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                  required
                  className="mt-0.5"
                />
                <Label htmlFor="terms" className="text-sm text-gray-300 leading-relaxed cursor-pointer">
                  I agree to the{" "}
                  <Link href="/terms" className="text-blue-400 hover:text-blue-300 transition-colors underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-blue-400 hover:text-blue-300 transition-colors underline">
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-500 text-white text-base py-6 font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed" 
                disabled={isLoading || !formData.agreeToTerms}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center pt-6 border-t border-gray-700">
              <p className="text-sm text-gray-300">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors underline">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Role Benefits */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-gray-700 bg-gray-800/50 backdrop-blur-sm text-center hover:bg-gray-800/70 transition-all hover:scale-105 hover:shadow-lg">
            <CardContent className="pt-6 pb-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="font-medium text-white mb-1">Students</h3>
              <p className="text-xs text-gray-400">Showcase projects & find opportunities</p>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50 backdrop-blur-sm text-center hover:bg-gray-800/70 transition-all hover:scale-105 hover:shadow-lg">
            <CardContent className="pt-6 pb-6">
              <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <GraduationCap className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="font-medium text-white mb-1">Professors</h3>
              <p className="text-xs text-gray-400">Mentor & collaborate on research</p>
            </CardContent>
          </Card>

          <Card className="border-gray-700 bg-gray-800/50 backdrop-blur-sm text-center hover:bg-gray-800/70 transition-all hover:scale-105 hover:shadow-lg">
            <CardContent className="pt-6 pb-6">
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Building className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="font-medium text-white mb-1">Companies</h3>
              <p className="text-xs text-gray-400">Discover talent & post opportunities</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
