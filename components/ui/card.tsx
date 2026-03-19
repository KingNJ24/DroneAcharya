import * as React from 'react'

import { cn } from '@/lib/utils'

export interface CardProps {
  title: string
  description: string
  children?: React.ReactNode
}

export const Card: React.FC<CardProps> = ({ title, description, children }) => {
  return (
    <div className="rounded-lg shadow-lg bg-gray-800 text-white p-6">
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      <div>{children}</div>
    </div>
  )
}

export const CardHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4">{children}</div>
)

export const CardContent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-gray-300">{children}</div>
)

export const CardDescription: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-gray-400">{children}</p>
)

export const CardTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-lg font-bold text-white">{children}</h3>
)
