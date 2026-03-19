import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const mentors = [
  {
    id: '1',
    name: 'Dr. A. Sharma',
    expertise: 'AI and Machine Learning',
    description: 'Expert in AI-powered drone navigation systems.',
  },
  {
    id: '2',
    name: 'Prof. R. Mehta',
    expertise: 'Aerospace Engineering',
    description: 'Specialist in drone aerodynamics and design.',
  },
  {
    id: '3',
    name: 'Ms. K. Gupta',
    expertise: 'Blockchain Technology',
    description: 'Experienced in blockchain-secured drone data systems.',
  },
];

const MentorConnectPage = () => {
  return (
    <div className="mentor-connect-page p-6 bg-gradient-to-r from-blue-900 via-gray-800 to-black min-h-screen">
      <h1 className="text-5xl font-extrabold text-center text-white mb-8">Mentor Connect</h1>
      <p className="text-lg text-center text-gray-300 mb-12">
        Find and connect with experienced mentors to guide you through your projects.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mentors.map((mentor, index) => (
          <Card
            key={index}
            className="border border-gray-700 shadow-lg hover:shadow-xl transition-shadow rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900"
          >
            <CardHeader className="bg-gradient-to-r from-gray-700 to-gray-800 text-white p-6">
              <CardTitle className="text-2xl font-bold mb-2 flex items-center">
                <span className="mr-2 text-blue-400">👨‍🏫</span>
                <Link href={`/mentor-connect/${mentor.id}`} className="hover:underline">
                  {mentor.name}
                </Link>
              </CardTitle>
              <p className="text-sm text-gray-400 italic">{mentor.expertise}</p>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-300 mb-4 text-justify">
                {mentor.description}
              </p>
              <Button
                variant="default"
                className="w-full bg-blue-600 text-white hover:bg-blue-500 transition-transform transform hover:scale-105"
              >
                Connect
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MentorConnectPage;