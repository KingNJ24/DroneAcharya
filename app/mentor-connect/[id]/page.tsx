"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useParams } from 'next/navigation';

const mentors = [
	{
		id: '1',
		name: 'Dr. A. Sharma',
		expertise: 'AI and Machine Learning',
		description: 'Expert in AI-powered drone navigation systems.',
		bio: 'Dr. A. Sharma has over 15 years of experience in AI and machine learning, specializing in drone navigation systems. He has published numerous research papers and mentored several successful projects.',
		achievements: ['Published 20+ research papers', 'Mentored 50+ successful projects', 'Keynote speaker at AI conferences'],
		projects: [
			{
				title: 'AI Drone Navigation System',
				description: 'Developed an AI-powered navigation system for drones to enhance autonomous flight capabilities.',
			},
			{
				title: 'Machine Learning for Drone Optimization',
				description: 'Implemented machine learning algorithms to optimize drone performance and battery usage.',
			},
		],
	},
	{
		id: '2',
		name: 'Prof. R. Mehta',
		expertise: 'Aerospace Engineering',
		description: 'Specialist in drone aerodynamics and design.',
		bio: 'Prof. R. Mehta is a renowned aerospace engineer with expertise in drone aerodynamics. He has worked on cutting-edge drone designs and collaborated with leading companies in the industry.',
		achievements: ['Developed 10+ drone prototypes', 'Collaborated with NASA', 'Awarded Best Aerospace Engineer 2022'],
		projects: [
			{
				title: 'Aerodynamic Drone Design',
				description: 'Designed drones with advanced aerodynamic features to improve flight stability and efficiency.',
			},
			{
				title: 'Wind Tunnel Testing for Drones',
				description: 'Conducted wind tunnel tests to analyze and enhance drone performance under various conditions.',
			},
		],
	},
	{
		id: '3',
		name: 'Ms. K. Gupta',
		expertise: 'Blockchain Technology',
		description: 'Experienced in blockchain-secured drone data systems.',
		bio: 'Ms. K. Gupta is a blockchain expert who has implemented secure data systems for drones. Her work focuses on leveraging blockchain to enhance data integrity and security.',
		achievements: ['Implemented blockchain for 100+ drones', 'Published 15+ blockchain articles', 'Speaker at Blockchain Summit'],
		projects: [
			{
				title: 'Blockchain for Drone Data Security',
				description: 'Developed a blockchain-based system to secure drone data and ensure integrity.',
			},
			{
				title: 'Decentralized Drone Communication',
				description: 'Created a decentralized communication protocol for drones using blockchain technology.',
			},
		],
	},
];

const MentorProfilePage = () => {
	const params = useParams();
	const { id } = params;

	const mentor = mentors.find((mentor) => mentor.id === id);

	if (!mentor) {
		return <p className="text-center text-red-500">Mentor not found</p>;
	}

	return (
		<div className="p-6 bg-gradient-to-r from-gray-900 via-gray-800 to-black min-h-screen">
			<Card className="max-w-4xl mx-auto border border-gray-700 shadow-xl rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
					<div className="flex items-center space-x-4">
						<div className="w-16 h-16 bg-gray-300 rounded-full"></div>
						<div>
							<CardTitle className="text-4xl font-extrabold mb-2">{mentor.name}</CardTitle>
							<p className="text-lg text-gray-300 italic">{mentor.expertise}</p>
						</div>
					</div>
				</CardHeader>
				<CardContent className="p-8 space-y-8">
					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<h3 className="text-2xl font-bold text-blue-400 mb-4">Biography</h3>
						<p className="text-gray-300 text-justify">{mentor.bio}</p>
					</div>

					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<h3 className="text-2xl font-bold text-blue-400 mb-4">Achievements</h3>
						<ul className="list-disc list-inside text-gray-300 space-y-2">
							{mentor.achievements.map((achievement, index) => (
								<li key={index}>{achievement}</li>
							))}
						</ul>
					</div>

					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<h3 className="text-2xl font-bold text-blue-400 mb-4">Projects</h3>
						<div className="space-y-4">
							{mentor.projects.map((project, index) => (
								<div key={index} className="bg-gray-700 p-4 rounded-lg shadow">
									<h4 className="text-xl font-semibold text-blue-300 mb-2">{project.title}</h4>
									<p className="text-gray-300 text-sm">{project.description}</p>
								</div>
							))}
						</div>
					</div>

					<Button
						variant="default"
						className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:scale-105 transition-transform py-3 text-lg font-semibold"
					>
						Connect with {mentor.name}
					</Button>
				</CardContent>
			</Card>
		</div>
	);
};

export default MentorProfilePage;