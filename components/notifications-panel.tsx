"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Bell, AlertTriangle, Clock, CheckCircle } from "lucide-react"

interface NotificationsPanelProps {
  onBack: () => void
}

const mockNotifications = [
  {
    id: "1",
    type: "sla-alert",
    title: "SLA Alert: Pothole Repair",
    message: "Task deadline approaching in 2 hours",
    timestamp: "2024-12-13T12:00:00Z",
    priority: "high",
  },
  {
    id: "2",
    type: "new-task",
    title: "New Task Assigned",
    message: "Tree branch blocking sidewalk on Elm Street",
    timestamp: "2024-12-13T11:30:00Z",
    priority: "medium",
  },
  {
    id: "3",
    type: "task-completed",
    title: "Task Completed",
    message: "Graffiti removal task has been marked as completed",
    timestamp: "2024-12-13T10:15:00Z",
    priority: "low",
  },
]

export function NotificationsPanel({ onBack }: NotificationsPanelProps) {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "sla-alert":
        return <AlertTriangle className="h-5 w-5 text-secondary" />
      case "new-task":
        return <Bell className="h-5 w-5 text-primary" />
      case "task-completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      default:
        return <Bell className="h-5 w-5 text-muted-foreground" />
    }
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
            <h1 className="text-lg font-semibold text-foreground">Notifications</h1>
            <p className="text-sm text-muted-foreground">Recent alerts and updates</p>
          </div>
        </div>
      </header>

      {/* Notifications List */}
      <div className="p-4 space-y-4">
        {mockNotifications.map((notification) => (
          <Card key={notification.id}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-medium text-foreground">{notification.title}</h3>
                    <Badge className={getPriorityColor(notification.priority)}>{notification.priority}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{notification.message}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(notification.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {mockNotifications.length === 0 && (
        <div className="p-8 text-center">
          <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No new notifications</p>
        </div>
      )}
    </div>
  )
}
