import React from 'react'
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  GraduationCap,
  Sparkles,
  Zap,
  Target,
  CheckCircle2
} from 'lucide-react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { blink } from '@/lib/blink'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const scheduleData = [
  { time: '08:00', type: 'lecture', title: 'Algorithms & Data Structures', course: 'CS301', room: 'Hall A' },
  { time: '10:00', type: 'study', title: 'AI Ethics Review', course: 'PH102', room: 'Library' },
  { time: '13:00', type: 'lab', title: 'Database Systems Practical', course: 'DB201', room: 'Lab 4' },
  { time: '15:30', type: 'rest', title: 'Lunch & Networking', course: 'Social', room: 'Cafeteria' },
  { time: '17:00', type: 'project', title: 'Group Project Meeting', course: 'CS301', room: 'Online' },
]

export default function Planner() {
  const [currentDate, setCurrentDate] = React.useState(new Date())

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">
            Smart Dynamic Planner
          </h2>
          <p className="text-muted-foreground mt-1">
            AI-optimized scheduling that adapts to your load and goals.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl h-11 border-primary/20 hover:bg-primary/5">
            <Sparkles className="w-4 h-4 mr-2 text-primary" />
            AI Reschedule
          </Button>
          <Button className="rounded-xl h-11 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Calendar Sidebar */}
        <div className="space-y-6">
          <Card className="rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm overflow-hidden p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold font-display">February 2026</h3>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><ChevronLeft className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><ChevronRight className="w-4 h-4" /></Button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {weekDays.map(day => (
                <span key={day} className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {[...Array(31)].map((_, i) => (
                <button 
                  key={i} 
                  className={cn(
                    "h-8 w-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all hover:bg-muted",
                    i + 1 === 11 ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "text-foreground"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </Card>

          <Card className="rounded-[2rem] border shadow-sm bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/10 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold font-display">Daily Goals</h3>
            </div>
            <div className="space-y-3">
              <GoalItem label="Finish OS Lab 4" done />
              <GoalItem label="Prepare for Algo Quiz" />
              <GoalItem label="Read AI Ethics Chapter 2" />
            </div>
            <Button variant="ghost" className="w-full text-xs font-bold uppercase tracking-widest text-primary hover:bg-primary/5 rounded-xl">
              Edit Goals
            </Button>
          </Card>
        </div>

        {/* Schedule Main View */}
        <Card className="lg:col-span-3 rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col">
          <CardHeader className="px-8 py-6 border-b bg-muted/20 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-display">Today's Schedule</CardTitle>
              <CardDescription>Wednesday, Feb 11, 2026</CardDescription>
            </div>
            <div className="flex bg-background/50 p-1 rounded-xl border border-primary/10">
              <Button size="sm" className="rounded-lg h-8 px-4 text-xs font-bold">List</Button>
              <Button size="sm" variant="ghost" className="rounded-lg h-8 px-4 text-xs font-bold text-muted-foreground">Grid</Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-y-auto">
            <div className="relative">
              {/* Timeline Marker */}
              <div className="absolute left-[90px] top-0 bottom-0 w-px bg-border/50" />
              
              <div className="divide-y divide-border/30">
                {scheduleData.map((item, i) => (
                  <div key={i} className="flex group hover:bg-muted/20 transition-all">
                    <div className="w-[100px] py-8 px-6 text-right shrink-0">
                      <span className="text-sm font-bold text-muted-foreground">{item.time}</span>
                    </div>
                    <div className="flex-1 py-8 px-8 flex items-center justify-between">
                      <div className="flex items-start gap-5">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                          getScheduleTypeColor(item.type)
                        )}>
                          {getScheduleTypeIcon(item.type)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{item.title}</h4>
                            <Badge variant="outline" className="rounded-full text-[10px] uppercase font-bold tracking-wider border-primary/20 text-primary">
                              {item.course}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground flex items-center gap-3 font-medium">
                            <span className="flex items-center gap-1"><Target className="w-3.5 h-3.5" /> {item.room}</span>
                            <span className="w-1 h-1 rounded-full bg-border" />
                            <span className="capitalize">{item.type}</span>
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function GoalItem({ label, done }: { label: string, done?: boolean }) {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className={cn(
        "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
        done ? "bg-primary border-primary" : "border-primary/20 group-hover:border-primary/50"
      )}>
        {done && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
      </div>
      <span className={cn(
        "text-sm font-medium transition-all",
        done ? "text-muted-foreground line-through" : "text-foreground"
      )}>
        {label}
      </span>
    </div>
  )
}

function getScheduleTypeColor(type: string) {
  switch (type) {
    case 'lecture': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
    case 'study': return 'bg-primary/10 text-primary'
    case 'lab': return 'bg-secondary/10 text-secondary'
    case 'rest': return 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
    case 'project': return 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-muted text-muted-foreground'
  }
}

function getScheduleTypeIcon(type: string) {
  switch (type) {
    case 'lecture': return <GraduationCap className="w-5 h-5" />
    case 'study': return <Clock className="w-5 h-5" />
    case 'lab': return <Zap className="w-5 h-5" />
    case 'rest': return <Sparkles className="w-5 h-5" />
    case 'project': return <Target className="w-5 h-5" />
    default: return <Clock className="w-5 h-5" />
  }
}
