import React from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  Zap, 
  BrainCircuit,
  ArrowDownRight,
  ArrowUpRight,
  Info
} from 'lucide-react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const performanceData = [
  { name: 'Week 1', score: 85 },
  { name: 'Week 2', score: 82 },
  { name: 'Week 3', score: 88 },
  { name: 'Week 4', score: 92 },
  { name: 'Week 5', score: 78 },
  { name: 'Week 6', score: 84 },
  { name: 'Week 7', score: 89 },
]

const subjectBreakdown = [
  { name: 'Algorithms', value: 92, color: 'hsl(var(--primary))' },
  { name: 'Operating Systems', value: 78, color: 'hsl(var(--secondary))' },
  { name: 'AI Ethics', value: 95, color: '#f59e0b' },
  { name: 'Database Systems', value: 84, color: '#ec4899' },
]

export default function Analytics() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">
            Academic Performance Analytics
          </h2>
          <p className="text-muted-foreground mt-1">
            Predictive insights and detailed progress tracking powered by AI.
          </p>
        </div>
        <Button className="rounded-xl h-11 shadow-lg shadow-primary/20 gap-2">
          <BrainCircuit className="w-4 h-4" />
          Regenerate Insights
        </Button>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm">
          <CardHeader className="px-8 pt-8">
            <CardTitle className="text-xl font-display">Weekly Performance Trend</CardTitle>
            <CardDescription>Aggregate assessment scores over the last 7 weeks</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 pt-4">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '1rem',
                      boxShadow: 'var(--shadow-lg)'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Predictive Card */}
        <Card className="rounded-[2rem] border shadow-sm bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/10 overflow-hidden">
          <CardHeader className="px-8 pt-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-2">
              <Zap className="w-5 h-5" />
            </div>
            <CardTitle className="text-xl font-display">AI Grade Predictor</CardTitle>
            <CardDescription>Projected outcome based on current trajectory</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 space-y-8">
            <div className="text-center space-y-2">
              <div className="text-7xl font-bold font-display tracking-tighter bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                A-
              </div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                Confidence: 89%
              </p>
            </div>

            <div className="space-y-6">
              <PredictionItem 
                label="Probability of A" 
                value={45} 
                color="bg-primary"
              />
              <PredictionItem 
                label="Risk of Performance Dip" 
                value={12} 
                color="bg-destructive"
              />
              <PredictionItem 
                label="Study Efficiency" 
                value={78} 
                color="bg-secondary"
              />
            </div>

            <div className="p-4 rounded-2xl bg-background/50 border border-primary/10">
              <p className="text-xs leading-relaxed text-muted-foreground flex gap-2">
                <Info className="w-4 h-4 shrink-0 text-primary" />
                <span>To reach an <strong>A</strong>, increase study time by <strong>4.5 hours</strong> per week focused on <strong>Theoretical Labs</strong>.</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-2 rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm">
          <CardHeader className="px-8 pt-8">
            <CardTitle className="text-xl font-display">Subject Proficiency</CardTitle>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '1rem'
                    }}
                  />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {subjectBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weaknesses List */}
        <Card className="rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm">
          <CardHeader className="px-8 pt-8">
            <CardTitle className="text-xl font-display">Attention Areas</CardTitle>
            <CardDescription>Detected vulnerabilities</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 space-y-4">
            <WeaknessItem 
              subject="Operating Systems" 
              topic="Memory Management" 
              level="High Risk"
            />
            <WeaknessItem 
              subject="Database Systems" 
              topic="Normalization" 
              level="Medium Risk"
            />
            <WeaknessItem 
              subject="Algorithms" 
              topic="Dynamic Programming" 
              level="Strategic Gap"
            />
          </CardContent>
        </Card>

        {/* Weekly Progress */}
        <Card className="rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm">
          <CardHeader className="px-8 pt-8">
            <CardTitle className="text-xl font-display">Weekly Goal</CardTitle>
            <CardDescription>Tracking your 30h target</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 flex flex-col items-center justify-center space-y-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="none" 
                  stroke="hsl(var(--muted))" 
                  strokeWidth="8"
                />
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="none" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth="8"
                  strokeDasharray="282.7"
                  strokeDashoffset={282.7 * (1 - 0.75)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">75%</span>
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Done</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-foreground">22.5 / 30 Hours</p>
              <p className="text-xs text-muted-foreground">Keep pushing, only 7.5h left!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function PredictionItem({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <Progress value={value} className={cn("h-1.5", color)} />
    </div>
  )
}

function WeaknessItem({ subject, topic, level }: { subject: string, topic: string, level: string }) {
  return (
    <div className="flex items-start gap-3 group">
      <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center text-destructive shrink-0">
        <AlertTriangle className="w-4 h-4" />
      </div>
      <div className="flex-1 overflow-hidden">
        <p className="text-xs font-bold text-destructive uppercase tracking-widest mb-0.5">{level}</p>
        <p className="text-sm font-bold text-foreground truncate">{subject}</p>
        <p className="text-xs text-muted-foreground truncate">{topic}</p>
      </div>
    </div>
  )
}
