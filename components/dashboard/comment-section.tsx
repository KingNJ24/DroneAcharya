"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Send, Users, GraduationCap, Building } from "lucide-react"

interface Comment {
  id: number
  author: string
  authorRole: string
  authorAvatar: string
  content: string
  timestamp: string
  likes: number
  replies: Comment[]
}

interface CommentSectionProps {
  comments: Comment[]
  projectId: number
}

export function CommentSection({ comments, projectId }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("")
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [replyText, setReplyText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "student":
        return <Users className="h-3 w-3" />
      case "professor":
        return <GraduationCap className="h-3 w-3" />
      case "company":
        return <Building className="h-3 w-3" />
      default:
        return null
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "student":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "professor":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "company":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("New comment:", { projectId, content: newComment })
    setNewComment("")
    setIsSubmitting(false)
  }

  const handleSubmitReply = async (commentId: number) => {
    if (!replyText.trim()) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("New reply:", { commentId, content: replyText })
    setReplyText("")
    setReplyingTo(null)
    setIsSubmitting(false)
  }

  const CommentComponent = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div className={`space-y-3 ${isReply ? "ml-12 border-l-2 border-border pl-4" : ""}`}>
      <div className="flex items-start space-x-3">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary/10 text-primary text-xs">{comment.authorAvatar}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <div className="flex items-center space-x-2">
            <span className="font-medium text-foreground text-sm">{comment.author}</span>
            <Badge variant="outline" className={`text-xs ${getRoleColor(comment.authorRole)}`}>
              <div className="flex items-center space-x-1">
                {getRoleIcon(comment.authorRole)}
                <span className="capitalize">{comment.authorRole}</span>
              </div>
            </Badge>
            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
          </div>
          <p className="text-sm text-foreground">{comment.content}</p>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
              <Heart className="h-3 w-3 mr-1" />
              {comment.likes}
            </Button>
            {!isReply && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
              >
                <MessageCircle className="h-3 w-3 mr-1" />
                Reply
              </Button>
            )}
          </div>

          {/* Reply Form */}
          {replyingTo === comment.id && (
            <div className="space-y-2 pt-2">
              <Textarea
                placeholder="Write a reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-[60px] text-sm bg-background"
              />
              <div className="flex items-center space-x-2">
                <Button size="sm" onClick={() => handleSubmitReply(comment.id)} disabled={isSubmitting}>
                  <Send className="h-3 w-3 mr-1" />
                  {isSubmitting ? "Sending..." : "Reply"}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setReplyingTo(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="space-y-3">
          {comment.replies.map((reply) => (
            <CommentComponent key={reply.id} comment={reply} isReply={true} />
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Add Comment */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-playfair text-lg">Add a Comment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Share your thoughts, ask questions, or provide feedback..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[100px] bg-background"
          />
          <div className="flex justify-end">
            <Button onClick={handleSubmitComment} disabled={!newComment.trim() || isSubmitting}>
              <Send className="h-4 w-4 mr-2" />
              {isSubmitting ? "Posting..." : "Post Comment"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Comments List */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-playfair text-lg">Comments ({comments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {comments.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => (
                <CommentComponent key={comment.id} comment={comment} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">No comments yet</h3>
              <p className="text-muted-foreground">Be the first to share your thoughts on this project!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
