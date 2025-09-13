"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Clock, AlertTriangle, CheckCircle, PlayCircle, Search, Filter, Bell, User } from "lucide-react"
import { TaskDetails } from "@/components/task-details"
import { NotificationsPanel } from "@/components/notifications-panel"
import { ProfileSettings } from "@/components/profile-settings"

type TaskStatus = "pending" | "in-progress" | "completed"
type TaskPriority = "high" | "medium" | "low"

interface Task {
  id: string
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  location: string
  slaDeadline: string
  citizenPhoto?: string
  assignedDate: string
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Pothole Repair on Main Street",
    description: "Large pothole causing traffic issues near intersection",
    priority: "high",
    status: "pending",
    location: "Anna Nagar, Chennai",
    slaDeadline: "2024-12-15T14:00:00Z",
    assignedDate: "2024-12-13T09:00:00Z",
  },
  {
    id: "2",
    title: "Broken Streetlight",
    description: "Street light not functioning, creating safety hazard",
    priority: "medium",
    status: "in-progress",
    location: "T. Nagar, Chennai",
    slaDeadline: "2024-12-16T18:00:00Z",
    assignedDate: "2024-12-12T15:30:00Z",
  },
  {
    id: "3",
    title: "Graffiti Removal",
    description: "Graffiti on public building wall",
    priority: "low",
    status: "completed",
    location: "Adyar, Chennai",
    slaDeadline: "2024-12-14T12:00:00Z",
    assignedDate: "2024-12-11T10:00:00Z",
  },
  {
    id: "4",
    title: "Water Pipe Leak",
    description: "Major water leak affecting residential area",
    priority: "high",
    status: "pending",
    location: "Velachery, Chennai",
    slaDeadline: "2024-12-15T16:00:00Z",
    assignedDate: "2024-12-13T11:00:00Z",
  },
  {
    id: "5",
    title: "Traffic Signal Malfunction",
    description: "Traffic signal not working properly at busy intersection",
    priority: "high",
    status: "in-progress",
    location: "Mylapore, Chennai",
    slaDeadline: "2024-12-14T20:00:00Z",
    assignedDate: "2024-12-12T08:30:00Z",
  },
  {
    id: "6",
    title: "Park Maintenance",
    description: "Regular maintenance required for public park facilities",
    priority: "medium",
    status: "pending",
    location: "Guindy, Chennai",
    slaDeadline: "2024-12-17T10:00:00Z",
    assignedDate: "2024-12-13T14:00:00Z",
  },
  {
    id: "7",
    title: "Drain Cleaning",
    description: "Storm drain blocked causing water logging",
    priority: "medium",
    status: "completed",
    location: "Nungambakkam, Chennai",
    slaDeadline: "2024-12-13T18:00:00Z",
    assignedDate: "2024-12-11T16:00:00Z",
  },
  {
    id: "8",
    title: "Bus Stop Repair",
    description: "Bus stop shelter damaged and needs repair",
    priority: "low",
    status: "pending",
    location: "Tambaram, Chennai",
    slaDeadline: "2024-12-18T12:00:00Z",
    assignedDate: "2024-12-13T13:00:00Z",
  },
]

export function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [currentView, setCurrentView] = useState<"dashboard" | "task-details" | "notifications" | "profile">(
    "dashboard",
  )
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = statusFilter === "all" || task.status === statusFilter
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case "high":
        return "bg-secondary text-secondary-foreground"
      case "medium":
        return "bg-yellow-500 text-white"
      case "low":
        return "bg-green-500 text-white"
    }
  }

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "in-progress":
        return <PlayCircle className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case "pending":
        return "text-yellow-600"
      case "in-progress":
        return "text-blue-600"
      case "completed":
        return "text-green-600"
    }
  }

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setCurrentView("task-details")
  }

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task)))
  }

  if (currentView === "task-details" && selectedTask) {
    return (
      <TaskDetails task={selectedTask} onBack={() => setCurrentView("dashboard")} onUpdateStatus={updateTaskStatus} />
    )
  }

  if (currentView === "notifications") {
    return <NotificationsPanel onBack={() => setCurrentView("dashboard")} />
  }

  if (currentView === "profile") {
    return <ProfileSettings onBack={() => setCurrentView("dashboard")} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Task Dashboard</h1>
            <p className="text-sm text-muted-foreground">Municipal Services Portal</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setCurrentView("notifications")} className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setCurrentView("profile")}>
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="pt-20">
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Tasks</p>
                  <p className="text-2xl font-bold text-foreground">
                    {tasks.filter((t) => t.status === "pending").length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-foreground">
                    {tasks.filter((t) => t.status === "in-progress").length}
                  </p>
                </div>
                <PlayCircle className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-foreground">
                    {tasks.filter((t) => t.status === "completed").length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="p-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={(value: TaskStatus | "all") => setStatusFilter(value)}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tasks</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Task List */}
        <div className="p-4 space-y-4">
          {filteredTasks.map((task) => (
            <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4" onClick={() => handleTaskClick(task)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{task.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={getPriorityColor(task.priority)}>{task.priority.toUpperCase()}</Badge>
                    <div className={`flex items-center gap-1 ${getStatusColor(task.status)}`}>
                      {getStatusIcon(task.status)}
                      <span className="text-sm capitalize">{task.status.replace("-", " ")}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{task.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <AlertTriangle className="h-4 w-4 text-secondary" />
                    <span>Due: {new Date(task.slaDeadline).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No tasks found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
