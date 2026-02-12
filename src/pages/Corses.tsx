import React from 'react'
import { 
  GraduationCap, 
  Plus, 
  Search, 
  MoreVertical, 
  Users, 
  Calendar, 
  ArrowUpRight,
  TrendingUp,
  Clock,
  BookOpen
} from 'lucide-react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardFooter
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { blink } from '@/lib/blink'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const initialCourses = [
  { id: '1', name: 'Algorithms & Data Structures', code: 'CS301', credits: 4, grade: 92, status: 'Active', professor: 'Dr. Sarah Jenkins' },
  { id: '2', name: 'Operating Systems', code: 'CS302', credits: 4, grade: 78, status: 'Active', professor: 'Prof. Michael Chen' },
  { id: '3', name: 'Database Systems', code: 'DB201', credits: 3, grade: 84, status: 'Active', professor: 'Dr. Alan Turing' },
  { id: '4', name: 'AI Ethics & Society', code: 'PH102', credits: 2, grade: 95, status: 'Completed', professor: 'Prof. Ada Lovelace' },
]

export default function Courses() {
  const [courses, setCourses] = React.useState(initialCourses)
  const [search, setSearch] = React.useState('')

  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.code.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">
            Academic Courses
          </h2>
          <p className="text-muted-foreground mt-1">
            Manage your curriculum and track your academic journey.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search courses..." 
              className="pl-10 rounded-xl bg-background border-primary/10 h-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button className="rounded-xl h-11 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" />
            Add Course
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="rounded-[2rem] border shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardHeader className="p-8 pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="rounded-full text-[10px] font-bold tracking-widest uppercase py-0.5 px-2">
                    {course.code}
                  </Badge>
                  <span className="text-xs font-bold text-muted-foreground">• {course.credits} Credits</span>
                </div>
                <CardTitle className="text-xl font-display group-hover:text-primary transition-colors">{course.name}</CardTitle>
                <p className="text-sm text-muted-foreground font-medium flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {course.professor}
                </p>
              </div>
            </CardHeader>
            <CardContent className="px-8 py-4 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Current Grade</span>
                  <span className={cn(
                    "text-2xl font-bold font-display",
                    course.grade >= 90 ? "text-primary" : course.grade >= 80 ? "text-secondary" : "text-orange-500"
                  )}>{course.grade}%</span>
                </div>
                <Progress value={course.grade} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-2xl bg-muted/50 border border-border/50">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Rank</p>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-primary" />
                    <span className="text-sm font-bold">Top 5%</span>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-muted/50 border border-border/50">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Next Task</p>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-secondary" />
                    <span className="text-sm font-bold italic">Friday</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="px-8 pb-8 pt-0">
              <Button variant="outline" className="w-full rounded-xl gap-2 font-bold hover:bg-primary/5 hover:border-primary/30 transition-all">
                Course Dashboard <ArrowUpRight className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}

        {/* Empty State / Add Card */}
        <button className="group relative rounded-[2rem] border border-dashed border-primary/20 p-8 min-h-[350px] flex flex-col items-center justify-center text-center gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all">
          <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
            <Plus className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-lg font-display">Enroll New Course</h4>
            <p className="text-sm text-muted-foreground max-w-[200px]">Add more subjects to your academic profile.</p>
          </div>
        </button>
      </div>
    </div>
  )
}
