"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bone as Drone, ArrowLeft } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const router = require('next/navigation').useRouter();
  const [error, setError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Hardcoded admin credentials
    if (email === "admin@admin.com" && password === "123456") {
      setIsLoading(false);
      router.push("/project-hub");
      return;
    }

    // Simulate login process
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    setError("Invalid credentials. Please try again.");
  }

  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen flex items-center justify-center">
      <div className="max-w-lg w-full bg-gray-700 p-10 rounded-xl shadow-2xl">
        <h1 className="text-5xl font-extrabold text-center text-white mb-6">Welcome Back</h1>
        <p className="text-center text-gray-400 mb-8 text-lg">Sign in to your account to continue</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-700 rounded-lg px-4 py-2 mb-2 text-center">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-300 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-300 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Role selection removed from login. Role is set at signup. */}
          <div className="flex justify-between items-center">
            <Link
              href="/forgot-password"
              className="text-sm text-blue-400 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:scale-105 transition-transform py-3 text-lg font-semibold shadow-lg hover:shadow-xl"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-blue-400 hover:underline">
              Sign up
            </Link>
          </p>
        </div>

        <div className="mt-8 bg-gray-800 p-6 rounded-lg shadow-lg">
          <p className="text-center text-gray-300 mb-4 text-lg">
            New to Dron-a-charya? Join as a{" "}
            <span className="font-semibold text-blue-400">Student</span> to showcase projects,{" "}
            <span className="font-semibold text-blue-400">Professor</span> to mentor, or{" "}
            <span className="font-semibold text-blue-400">Company</span> to discover talent.
          </p>
          <div className="space-y-4">
            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:scale-105 transition-transform py-3 text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              Login as User
            </Button>
            <Button
              className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white hover:scale-105 transition-transform py-3 text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              Login as Organization
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
