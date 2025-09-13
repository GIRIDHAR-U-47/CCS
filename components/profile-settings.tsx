"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, User, MapPin, Clock, CheckCircle, LogOut, Settings } from "lucide-react"

interface ProfileSettingsProps {
  onBack: () => void
}

const mockProfile = {
  name: "John Smith",
  id: "SUP-001",
  department: "Public Works",
  email: "j.smith@city.gov",
  phone: "(555) 123-4567",
  zone: "Downtown District",
  startDate: "2020-03-15",
}

const mockCompletedTasks = [
  {
    id: "1",
    title: "Graffiti Removal - City Hall",
    completedDate: "2024-12-13",
    priority: "low",
  },
  {
    id: "2",
    title: "Streetlight Repair - Oak Ave",
    completedDate: "2024-12-12",
    priority: "medium",
  },
  {
    id: "3",
    title: "Pothole Repair - Main St",
    completedDate: "2024-12-11",
    priority: "high",
  },
]

export function ProfileSettings({ onBack }: ProfileSettingsProps) {
  const handleLogout = () => {
    // In a real app, this would clear authentication and redirect
    window.location.reload()
  }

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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Profile & Settings</h1>
            <p className="text-sm text-muted-foreground">Supervisor information and preferences</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Supervisor Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium">{mockProfile.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Employee ID</p>
                <p className="font-medium">{mockProfile.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-medium">{mockProfile.department}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{mockProfile.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{mockProfile.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Assigned Zone</p>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{mockProfile.zone}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>Your task completion statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">24</p>
                <p className="text-sm text-muted-foreground">Tasks Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">98%</p>
                <p className="text-sm text-muted-foreground">On-Time Rate</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-500">4.8</p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">3.2</p>
                <p className="text-sm text-muted-foreground">Years Service</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Completed Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Recent Completed Tasks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockCompletedTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{task.title}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Clock className="h-3 w-3" />
                    <span>Completed: {new Date(task.completedDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Settings Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Settings className="h-4 w-4 mr-2" />
              Notification Preferences
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <User className="h-4 w-4 mr-2" />
              Update Profile Information
            </Button>
            <Button variant="destructive" className="w-full justify-start" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
