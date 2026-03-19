"use client";

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bone as Drone, Users, Shield, Lightbulb, Star, ArrowRight, Play } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Drone className="h-8 w-8 text-blue-400" />
              <span className="font-playfair font-bold text-xl text-white">Dron-a-charya</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">
                Impact
              </a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                About
              </a>
              <Button
                variant="outline"
                size="sm"
                className="text-white border-white hover:bg-blue-600 hover:text-white bg-blue-600"
                onClick={() => router.push("/login")}
              >
                Login
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit bg-blue-600 text-white">
                  Empowering Innovation
                </Badge>
                <h1 className="font-playfair font-bold text-4xl lg:text-6xl text-white leading-tight">
                  Dron-a-charya – Empowering Drone Innovation in India
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Connect students, professors, and companies in a collaborative ecosystem for drone technology
                  advancement. Build projects, find mentors, and secure opportunities with blockchain-verified
                  contributions.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-base bg-blue-600 hover:bg-blue-500 text-white">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base border-white text-white hover:bg-blue-600 hover:text-white bg-blue-600"
                  onClick={() => router.push("/login")}
                >
                  Login
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-400" />
                  <span>1000+ Users</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Lightbulb className="h-4 w-4 text-blue-400" />
                  <span>500+ Projects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-blue-400" />
                  <span>Blockchain Secured</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-800 to-gray-800 p-8 flex items-center justify-center">
                <img
                  src="/modern-drone-flying-over-indian-landscape-with-tec.png"
                  alt="Drone innovation in India"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">Platform Features</h2>
          <p className="text-lg text-gray-300 mb-12">
            Discover the tools and resources to innovate and collaborate in the drone technology space.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-playfair">Project Hub</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Showcase your drone projects, collaborate with peers, and get feedback from industry experts
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="font-playfair">Mentor Connect</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Connect with experienced professors and industry professionals for guidance and mentorship
                </CardDescription>
                <div className="text-center mt-4">
                  <a href="/mentor-connect" className="text-primary hover:underline">
                    Learn More
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Drone className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-playfair">Company Outreach</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Get discovered by leading drone companies and access internship and job opportunities
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-chart-4" />
                </div>
                <CardTitle className="font-playfair">Blockchain Security</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Secure, verifiable records of your contributions and achievements using blockchain technology
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials/Impact Section */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="w-fit mx-auto">
              Success Stories
            </Badge>
            <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground">
              Transforming Drone Innovation Across India
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription>
                  "Dron-a-charya connected me with a mentor who helped me land an internship at a leading drone company.
                  The platform's project showcase feature was instrumental."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">AR</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Arjun Reddy</p>
                    <p className="text-sm text-muted-foreground">Engineering Student, IIT Delhi</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription>
                  "As a professor, I've been able to guide numerous students through the platform. The blockchain
                  verification adds credibility to student achievements."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-accent">PS</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Prof. Priya Sharma</p>
                    <p className="text-sm text-muted-foreground">Aerospace Engineering, IISc</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription>
                  "We've discovered exceptional talent through Dron-a-charya. The platform makes it easy to identify
                  students with real-world project experience."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-secondary">RK</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Rajesh Kumar</p>
                    <p className="text-sm text-muted-foreground">CTO, DroneWorks India</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <p className="font-playfair font-bold text-3xl text-foreground">1000+</p>
              <p className="text-muted-foreground">Active Users</p>
            </div>
            <div className="space-y-2">
              <p className="font-playfair font-bold text-3xl text-foreground">500+</p>
              <p className="text-muted-foreground">Projects Shared</p>
            </div>
            <div className="space-y-2">
              <p className="font-playfair font-bold text-3xl text-foreground">200+</p>
              <p className="text-muted-foreground">Mentorship Connections</p>
            </div>
            <div className="space-y-2">
              <p className="font-playfair font-bold text-3xl text-foreground">50+</p>
              <p className="text-muted-foreground">Company Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-primary-foreground">
              Ready to Shape the Future of Drone Technology?
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Join thousands of students, professors, and companies already collaborating on Dron-a-charya
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-base">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Drone className="h-6 w-6 text-primary" />
                <span className="font-playfair font-bold text-lg text-foreground">Dron-a-charya</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Empowering drone innovation across India through collaboration, mentorship, and secure blockchain
                technology.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Project Hub
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Find Mentors
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Company Connect
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blockchain Verify
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Students
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Professors
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Companies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Success Stories
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Dron-a-charya. All rights reserved. Empowering drone innovation in India.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
