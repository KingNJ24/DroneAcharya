"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const ProfilePage = () => {
  return (
    <div className="p-6 bg-gradient-to-r from-gray-900 via-gray-800 to-black min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar Profile Card */}
        <Card className="border border-gray-700 shadow-lg rounded-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mb-4"></div>
              <CardTitle className="text-xl font-bold">Sarah Anderson</CardTitle>
              <p className="text-sm">Product Designer</p>
              <p className="text-sm">San Francisco, CA</p>
              <p className="text-sm">Joined March 2021</p>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <Button variant="default" className="w-full bg-blue-600 text-white hover:bg-blue-500">
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Welcome Section */}
          <Card className="border border-gray-700 shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
              <CardTitle className="text-2xl font-bold">Welcome back, Sarah!</CardTitle>
              <p className="text-sm">Track your professional growth and achievements</p>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-400">24</p>
                <p className="text-sm text-gray-300">Achievements</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-400">1.2K</p>
                <p className="text-sm text-gray-300">Profile Views</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-400">500+</p>
                <p className="text-sm text-gray-300">Connections</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-400">89</p>
                <p className="text-sm text-gray-300">Endorsements</p>
              </div>
            </CardContent>
          </Card>

          {/* About Section */}
          <Card className="border border-gray-700 shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
              <CardTitle className="text-xl font-bold">About Me</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-sm text-gray-300 mb-4">
                Passionate product designer with over 8 years of experience creating user-centered digital experiences.
                I specialize in transforming complex problems into simple, elegant solutions that delight users and drive
                business results.
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-300">Skill: User Research</p>
                  <Progress value={80} className="h-2 bg-gray-700" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Skill: Design Thinking</p>
                  <Progress value={90} className="h-2 bg-gray-700" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Skill: Accessibility</p>
                  <Progress value={70} className="h-2 bg-gray-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activity Section */}
          <Card className="border border-gray-700 shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
              <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="text-sm text-gray-300">
                <p>✔️ Completed "UX Design Principles" course</p>
                <p>✔️ Published "Designing for Accessibility" article</p>
                <p>✔️ Joined "Product Design Meetup" event</p>
              </div>
            </CardContent>
          </Card>

          {/* Achievements Section */}
          <Card className="border border-gray-700 shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
              <CardTitle className="text-xl font-bold">Achievements</CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Badge className="bg-blue-600 text-white">Top Designer Award 2023</Badge>
              <Badge className="bg-blue-600 text-white">Best Accessibility Design</Badge>
              <Badge className="bg-blue-600 text-white">Innovative UX Solutions</Badge>
              <Badge className="bg-blue-600 text-white">AI-Driven Design Excellence</Badge>
            </CardContent>
          </Card>

          {/* Tabs Section */}
          <Card className="border border-gray-700 shadow-lg rounded-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
              <CardTitle className="text-xl font-bold">More Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Tabs defaultValue="projects">
                <TabsList className="flex space-x-4">
                  <TabsTrigger value="projects" className="text-white">Projects</TabsTrigger>
                  <TabsTrigger value="skills" className="text-white">Skills</TabsTrigger>
                  <TabsTrigger value="contact" className="text-white">Contact</TabsTrigger>
                </TabsList>
                <TabsContent value="projects">
                  <p className="text-sm text-gray-300">Worked on "Drone Navigation System" and "AI-Powered Design Tool".</p>
                </TabsContent>
                <TabsContent value="skills">
                  <p className="text-sm text-gray-300">Expertise in Figma, Adobe XD, and Sketch.</p>
                </TabsContent>
                <TabsContent value="contact">
                  <p className="text-sm text-gray-300">Email: sarah@example.com | Phone: +1 234 567 890</p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;