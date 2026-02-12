import React from 'react'
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Trash2, 
  Loader2,
  BrainCircuit,
  GraduationCap,
  Target,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { blink } from '@/lib/blink'
import { useBlinkAuth } from '@blinkdotnew/react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AIConsultant() {
  const [messages, setMessages] = React.useState<Message[]>([
    { 
      role: 'assistant', 
      content: "Hello! I'm your UniGenius AI Professor. How can I help you with your studies today? I can analyze your performance, create study plans, or answer complex academic questions." 
    }
  ])
  const [input, setInput] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)
  const { user } = useBlinkAuth()
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  React.useEffect(() => {
    scrollToBottom()
  }, [messages])

  const SYSTEM_PROMPT = `You are the UniGenius AI Professor, a super-intelligent academic companion for university students. 

Your persona:
- Professional yet approachable, like a brilliant and encouraging professor.
- Highly analytical: you use student performance data to give precise advice.
- Strategic: you don't just answer questions; you suggest optimal study paths.
- Versatile: you can simplify complex theoretical concepts or dive deep into practical applications.

Core Tasks:
1. Performance Analysis: Analyze student grades and activity to predict outcomes and warn of performance dips.
2. Personalized Study Plans: Create detailed, hour-by-hour study schedules based on exam dates and difficulty.
3. Academic Q&A: Answer questions about courses (Theoretical and Practical) with clarity.
4. Strategy Suggestions: Suggest the best ways to prepare for quizzes, exams, and projects.

Student Info: ${user?.displayName}
Current Status: Active Semester`

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await blink.ai.generateText({
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
          { role: 'user', content: userMessage }
        ]
      })

      setMessages(prev => [...prev, { role: 'assistant', content: response.text }])
    } catch (error) {
      console.error('AI Error:', error)
      toast.error('The AI Professor is currently unavailable. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between shrink-0 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-display tracking-tight">AI Professor</h2>
            <p className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Online & Ready to Assist
            </p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="rounded-full gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/5 hover:border-destructive/30"
          onClick={() => setMessages([{ role: 'assistant', content: "Hello! I'm your UniGenius AI Professor. How can I help you with your studies today?" }])}
        >
          <Trash2 className="w-4 h-4" />
          Clear Chat
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
        {/* Suggestion Sidebar */}
        <div className="hidden lg:flex flex-col gap-4">
          <SuggestionCard 
            icon={BrainCircuit}
            title="Analysis"
            desc="Predict final grade for 'Data Structures'"
            onClick={(q) => setInput(q)}
          />
          <SuggestionCard 
            icon={Target}
            title="Strategy"
            desc="Optimal preparation for next week's Quiz"
            onClick={(q) => setInput(q)}
          />
          <SuggestionCard 
            icon={Zap}
            title="Planner"
            desc="Create a 3-day intense study plan"
            onClick={(q) => setInput(q)}
          />
          <SuggestionCard 
            icon={GraduationCap}
            title="Explanation"
            desc="Explain 'Recursion' like I'm 5"
            onClick={(q) => setInput(q)}
          />
        </div>

        {/* Chat Area */}
        <Card className="lg:col-span-3 flex flex-col rounded-[2rem] border shadow-xl overflow-hidden bg-card/50 backdrop-blur-xl">
          <CardContent className="flex-1 p-0 flex flex-col h-full">
            <ScrollArea className="flex-1 p-8">
              <div className="space-y-6">
                {messages.map((message, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "flex gap-4 max-w-[85%]",
                      message.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}
                  >
                    <Avatar className={cn(
                      "w-10 h-10 border-2 shadow-sm shrink-0",
                      message.role === 'assistant' ? "border-primary/20" : "border-secondary/20"
                    )}>
                      {message.role === 'assistant' ? (
                        <>
                          <AvatarImage src="" />
                          <AvatarFallback className="bg-primary/10 text-primary"><Bot className="w-5 h-5" /></AvatarFallback>
                        </>
                      ) : (
                        <>
                          <AvatarImage src={user?.avatarUrl} />
                          <AvatarFallback className="bg-secondary/10 text-secondary"><User className="w-5 h-5" /></AvatarFallback>
                        </>
                      )}
                    </Avatar>
                    <div className={cn(
                      "p-5 rounded-2xl text-sm leading-relaxed shadow-sm",
                      message.role === 'assistant' 
                        ? "bg-muted/50 border text-foreground rounded-tl-none" 
                        : "bg-primary text-primary-foreground rounded-tr-none"
                    )}>
                      {message.content.split('\n').map((line, j) => (
                        <p key={j} className={j > 0 ? "mt-2" : ""}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-4 mr-auto">
                    <Avatar className="w-10 h-10 border-2 border-primary/20 shrink-0">
                      <AvatarFallback className="bg-primary/10 text-primary"><Bot className="w-5 h-5" /></AvatarFallback>
                    </Avatar>
                    <div className="p-5 rounded-2xl bg-muted/50 border text-foreground rounded-tl-none flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                      <span className="text-sm font-medium animate-pulse">Professor is thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            <div className="p-6 border-t bg-muted/20">
              <div className="relative flex items-center gap-2">
                <Input 
                  placeholder="Ask the AI Professor anything..." 
                  className="h-14 pl-6 pr-14 rounded-full border-primary/10 focus-visible:ring-primary shadow-inner bg-background/80"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <Button 
                  size="icon" 
                  className="absolute right-2 h-10 w-10 rounded-full shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-[10px] text-center mt-3 text-muted-foreground uppercase font-bold tracking-widest flex items-center justify-center gap-2">
                <Sparkles className="w-3 h-3 text-primary" />
                UniGenius AI - Powered by Super Intelligence
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SuggestionCard({ icon: Icon, title, desc, onClick }: { icon: any, title: string, desc: string, onClick: (q: string) => void }) {
  return (
    <button 
      className="p-4 rounded-2xl border bg-card/50 backdrop-blur-sm text-left hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
      onClick={() => onClick(desc)}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors">{title}</span>
      </div>
      <p className="text-xs font-medium text-foreground leading-relaxed">{desc}</p>
    </button>
  )
}
