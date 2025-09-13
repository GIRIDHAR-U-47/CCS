"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, MapPin, AlertTriangle, Camera, Upload, CheckCircle, PlayCircle, User } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  status: "pending" | "in-progress" | "completed"
  location: string
  slaDeadline: string
  citizenPhoto?: string
  assignedDate: string
}

interface TaskDetailsProps {
  task: Task
  onBack: () => void
  onUpdateStatus: (taskId: string, status: "pending" | "in-progress" | "completed") => void
}

export function TaskDetails({ task, onBack, onUpdateStatus }: TaskDetailsProps) {
  const [notes, setNotes] = useState("")
  const [completionPhoto, setCompletionPhoto] = useState<File | null>(null)
  const [showUploadScreen, setShowUploadScreen] = useState(false)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-secondary text-secondary-foreground"
      case "medium":
        return "bg-yellow-500 text-white"
      case "low":
        return "bg-green-500 text-white"
    }
  }

  const handleStartJob = () => {
    onUpdateStatus(task.id, "in-progress")
  }

  const handleCompleteJob = () => {
    if (completionPhoto && notes.trim()) {
      onUpdateStatus(task.id, "completed")
      onBack()
    }
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setCompletionPhoto(file)
    }
  }

  const timeUntilDeadline = () => {
    const deadline = new Date(task.slaDeadline)
    const now = new Date()
    const diff = deadline.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    if (diff < 0) return "Overdue"
    if (hours < 24) return `${hours}h ${minutes}m remaining`
    const days = Math.floor(hours / 24)
    return `${days} days remaining`
  }

  if (showUploadScreen) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border p-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setShowUploadScreen(false)}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Upload Completion Proof</h1>
              <p className="text-sm text-muted-foreground">{task.title}</p>
            </div>
          </div>
        </header>

        <div className="p-4 space-y-6">
          {/* Photo Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Completion Photo
              </CardTitle>
              <CardDescription>Upload a photo showing the completed work</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                {completionPhoto ? (
                  <div className="space-y-2">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                    <p className="text-sm font-medium">Photo uploaded: {completionPhoto.name}</p>
                    <p className="text-xs text-muted-foreground">Timestamp: {new Date().toLocaleString()}</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">Tap to upload completion photo</p>
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoUpload}
                className="w-full p-2 border border-border rounded-md"
              />
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Completion Notes</CardTitle>
              <CardDescription>Add any relevant notes or observations about the completed work</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter completion notes and any observations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button onClick={handleCompleteJob} disabled={!completionPhoto || !notes.trim()} className="w-full" size="lg">
            <CheckCircle className="h-4 w-4 mr-2" />
            Mark Task as Completed
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Task Details</h1>
            <p className="text-sm text-muted-foreground">ID: {task.id}</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Task Info */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-xl mb-2">{task.title}</CardTitle>
                <CardDescription className="text-base">{task.description}</CardDescription>
              </div>
              <Badge className={getPriorityColor(task.priority)}>{task.priority.toUpperCase()}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{task.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Assigned: {new Date(task.assignedDate).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* SLA Timer */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-secondary" />
                <span className="font-medium">SLA Deadline</span>
              </div>
              <div className="text-right">
                <p className="font-semibold">{new Date(task.slaDeadline).toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">{timeUntilDeadline()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Citizen Photo */}
        {task.citizenPhoto && (
          <Card>
            <CardHeader>
              <CardTitle>Citizen Report Photo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted rounded-lg p-8 text-center">
                <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Citizen submitted photo would appear here</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Location Map Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Location Map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-8 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Interactive map would appear here</p>
              <p className="text-xs text-muted-foreground mt-1">{task.location}</p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          {task.status === "pending" && (
            <Button onClick={handleStartJob} className="w-full" size="lg">
              <PlayCircle className="h-4 w-4 mr-2" />
              Start Job
            </Button>
          )}

          {task.status === "in-progress" && (
            <Button onClick={() => setShowUploadScreen(true)} className="w-full" size="lg">
              <Camera className="h-4 w-4 mr-2" />
              Upload Completion Proof
            </Button>
          )}

          {task.status === "completed" && (
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="font-medium text-green-700">Task Completed</p>
              <p className="text-sm text-green-600">Great job! This task has been marked as completed.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
