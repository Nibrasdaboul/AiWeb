import React from 'react'
import {
  Plus,
  Clock,
  Calendar as CalendarIcon,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  BookOpen,
  ArrowUpRight,
  Filter,
  GraduationCap,
  Sparkles
} from 'lucide-react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { blink } from '@/lib/blink'
import { useBlinkAuth } from '@blinkdotnew/react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface Event {
  id: string
  course_id: string
  type: string
  title: string
  date: string
  priority: number
  status: string
  course_name?: string
}

export default function Dashboard() {
  const [events, setEvents] = React.useState<Event[]>([])
  const [courses, setCourses] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const { user } = useBlinkAuth()

  const fetchData = async () => {
    // Mock data for demonstration
    const mockCourses = [
      { id: '1', name: 'Data Structures' },
      { id: '2', name: 'Algorithms' },
      { id: '3', name: 'Database Systems' }
    ]
    const mockEvents = [
      {
        id: '1',
        course_id: '1',
        type: 'lecture',
        title: 'Introduction to Trees',
        date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        priority: 1,
        status: 'pending'
      },
      {
        id: '2',
        course_id: '2',
        type: 'quiz',
        title: 'Sorting Algorithms Quiz',
        date: new Date(Date.now() + 172800000).toISOString(), // Day after tomorrow
        priority: 2,
        status: 'pending'
      }
    ]

    const coursesMap = new Map(mockCourses.map(c => [c.id, c.name]))
    const enrichedEvents = mockEvents.map(e => ({
      ...e,
      course_name: coursesMap.get(e.course_id) || 'Unknown Course'
    }))

    setCourses(mockCourses)
    setEvents(enrichedEvents)
    setLoading(false)
  }

  React.useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse h-32" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">
            Welcome back, {user?.displayName?.split(' ')[0]} 👋
          </h2>
          <p className="text-muted-foreground mt-1">
            You have {events.length} upcoming items for this week.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl h-11 border-primary/20 hover:bg-primary/5">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button className="rounded-xl h-11 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" />
            New Course
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Overall GPA" 
          value="3.84" 
          trend="+0.12 this semester" 
          icon={TrendingUp}
          color="primary"
        />
        <StatsCard 
          title="Study Hours" 
          value="24.5h" 
          trend="Target: 30h" 
          icon={Clock}
          color="secondary"
        />
        <StatsCard 
          title="Current Courses" 
          value={courses.length.toString()} 
          trend="All systems go" 
          icon={BookOpen}
          color="accent"
        />
        <StatsCard 
          title="Tasks Done" 
          value="85%" 
          trend="Completion rate" 
          icon={CheckCircle2}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Events */}
        <Card className="lg:col-span-2 rounded-[2rem] border shadow-sm overflow-hidden bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b bg-muted/20 px-8 py-6">
            <div>
              <CardTitle className="text-xl font-display">Academic Timeline</CardTitle>
              <CardDescription>Upcoming lectures, quizzes, and deadlines</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 rounded-full font-medium">
              View Calendar
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {events.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
                  <CalendarIcon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-lg font-medium">All clear for now!</p>
                  <p className="text-muted-foreground">No upcoming events found.</p>
                </div>
                <Button variant="outline" className="rounded-full px-6">Add Event</Button>
              </div>
            ) : (
              <div className="divide-y">
                {events.map((event) => (
                  <div key={event.id} className="group hover:bg-muted/30 transition-all px-8 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                        getEventColor(event.type)
                      )}>
                        {getEventIcon(event.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-foreground">{event.title}</h4>
                          <Badge variant="outline" className="rounded-full text-[10px] uppercase font-bold tracking-wider px-2 py-0">
                            {event.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5 font-medium">
                          <GraduationCap className="w-3.5 h-3.5" />
                          {event.course_name}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">
                        {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </p>
                      <p className="text-xs text-muted-foreground font-medium">
                        {new Date(event.date).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Performance Assistant */}
        <Card className="rounded-[2rem] border shadow-sm flex flex-col bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/10">
          <CardHeader className="px-8 pt-8 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
              <Sparkles className="w-6 h-6" />
            </div>
            <CardTitle className="text-xl font-display">AI Genius Advisor</CardTitle>
            <CardDescription>Intelligent academic strategy and insights</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 space-y-6 flex-1 flex flex-col">
            <div className="p-5 rounded-2xl bg-background/50 border border-primary/10 space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <AlertCircle className="w-10 h-10 text-primary" />
              </div>
              <h5 className="font-bold text-primary text-sm uppercase tracking-wider flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Strategic Warning
              </h5>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Your performance in <strong>Data Structures</strong> has dipped by 15% recently. Our AI suggests focusing on <span className="text-foreground font-semibold underline decoration-primary/30">Binary Search Trees</span> before the next quiz on Friday.
              </p>
              <Button size="sm" variant="ghost" className="text-primary p-0 h-auto hover:bg-transparent font-bold">
                Generate Study Plan <ArrowUpRight className="ml-1 w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Syllabus Progress</span>
                  <span className="font-bold text-primary">72%</span>
                </div>
                <Progress value={72} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Predicted Final Grade</span>
                  <span className="font-bold text-secondary">A-</span>
                </div>
                <Progress value={90} className="h-2 bg-secondary/10 fill-secondary" />
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-primary/10">
              <p className="text-xs text-muted-foreground italic leading-relaxed">
                "Small daily improvements are the key to staggering long-term results."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatsCard({ title, value, trend, icon: Icon, color }: { title: string, value: string, trend: string, icon: any, color: 'primary' | 'secondary' | 'accent' }) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent'
  }

  return (
    <Card className="rounded-[2rem] border shadow-sm hover:shadow-lg transition-all duration-300 group overflow-hidden bg-card/50 backdrop-blur-sm">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-3 rounded-2xl transition-all duration-300 group-hover:scale-110", colorClasses[color])}>
            <Icon className="w-6 h-6" />
          </div>
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Add new ${title.toLowerCase()}`}
                className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Add new {title.toLowerCase()}
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase">{title}</p>
          <h3 className="text-3xl font-bold font-display">{value}</h3>
          <p className="text-xs font-semibold text-muted-foreground pt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3 text-primary" />
            {trend}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function getEventColor(type: string) {
  switch (type.toLowerCase()) {
    case 'lecture': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
    case 'quiz': return 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
    case 'exam': return 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
    case 'assignment': return 'bg-primary/10 text-primary'
    case 'project': return 'bg-secondary/10 text-secondary'
    case 'final': return 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-muted text-muted-foreground'
  }
}

function getEventIcon(type: string) {
  switch (type.toLowerCase()) {
    case 'lecture': return <BookOpen className="w-5 h-5" />
    case 'quiz': return <AlertCircle className="w-5 h-5" />
    case 'exam': return <AlertCircle className="w-5 h-5" />
    case 'assignment': return <CheckCircle2 className="w-5 h-5" />
    case 'project': return <Plus className="w-5 h-5" />
    case 'final': return <TrendingUp className="w-5 h-5" />
    default: return <BookOpen className="w-5 h-5" />
  }
}
