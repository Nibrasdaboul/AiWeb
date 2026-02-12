import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useBlinkAuth } from '@blinkdotnew/react'
import { blink } from '@/lib/blink'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { 
  LayoutDashboard, 
  GraduationCap, 
  Calendar, 
  BarChart3, 
  Sparkles, 
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react'
import Dashboard from '@/pages/Dashboard'
import AIConsultant from '@/pages/AIConsultant'
import Analytics from '@/pages/Analytics'
import StudyTools from '@/pages/StudyTools'
import Planner from '@/pages/Planner'
import Courses from '@/pages/Corses'
import Notes from '@/pages/Notes'

// Placeholder Pages
const CoursesPage = () => <div>Courses Content Coming Soon...</div>
const PlannerPage = () => <div>Planner Content Coming Soon...</div>
const AIConsultantPage = () => <div>AI Consultant Content Coming Soon...</div>
const StudyToolsPage = () => <div>Study Tools Content Coming Soon...</div>
const NotesPage = () => <div>Notes Content Coming Soon...</div>

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navbar */}
      <nav className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
              U
            </div>
            <span className="text-xl font-bold font-display tracking-tight">UniGenius AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="rounded-full" onClick={() => blink.auth.login()}>Log In</Button>
            <Button className="rounded-full shadow-lg shadow-primary/20" onClick={() => blink.auth.login()}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[128px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary blur-[128px] rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>The Future of Student Productivity</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tight leading-[0.9]">
            Your Academic Life, <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Supercharged.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            UniGenius AI is your all-in-one campus companion. Manage courses, optimize schedules, and ace your exams with personalized AI insights.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 rounded-full text-lg font-semibold gap-2 shadow-xl shadow-primary/25" onClick={() => blink.auth.login()}>
              Start Your Journey <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg font-semibold bg-background" onClick={() => blink.auth.login()}>
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 border-t bg-muted/20">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold font-display">Engineered for Success</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything a student needs, in one single dashboard powered by cutting-edge AI.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={LayoutDashboard}
              title="Smart Dashboard"
              description="A bird's eye view of your academic performance, upcoming deadlines, and priority tasks."
            />
            <FeatureCard 
              icon={Sparkles}
              title="AI Professor"
              description="Get instant answers, study plans, and grade predictions tailored to your performance."
            />
            <FeatureCard 
              icon={Calendar}
              title="Dynamic Planner"
              description="AI-driven scheduling that adapts to new deadlines and optimizes your study sessions."
            />
            <FeatureCard 
              icon={BarChart3}
              title="Predictive Analytics"
              description="Track your progress and get alerts before performance dips. Stay ahead of the curve."
            />
            <FeatureCard 
              icon={Zap}
              title="Study Tools"
              description="Generate summaries, flashcards, and practice quizzes in seconds from your notes."
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Campus Hub"
              description="Collaborate on projects, manage meetings, and track every delivery with ease."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t text-center text-muted-foreground">
        <p>© 2026 UniGenius AI. Empowering the next generation of scholars.</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl border bg-card hover:border-primary/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/5">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
        <Icon className="w-6 h-6 text-primary group-hover:text-white" />
      </div>
      <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function App() {
  const { user, isLoading, isAuthenticated } = useBlinkAuth()

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-primary">Uni</div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LandingPage />
  }

  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/consultant" element={<AIConsultant />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/tools" element={<StudyTools />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AppLayout>
    </Router>
  )
}

export default App