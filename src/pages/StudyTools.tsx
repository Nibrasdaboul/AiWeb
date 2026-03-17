import React from 'react'
import {
  Sparkles,
  BookOpen,
  PenTool,
  BrainCircuit,
  FileText,
  Zap,
  CheckCircle2,
  ChevronRight,
  Plus,
  Loader2,
  Copy,
  Download
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { blink } from '@/lib/blink'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function StudyTools() {
  const [activeTab, setActiveTab] = React.useState('summarizer')
  const [inputText, setInputText] = React.useState('')
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [result, setResult] = React.useState<any>(null)

  const handleCopy = () => {
    if (!result) return
    let textToCopy = ''
    if (typeof result === 'string') {
      textToCopy = result
    } else if (Array.isArray(result)) {
      if (activeTab === 'flashcards') {
        textToCopy = result.map((c: any, i: number) => `Q${i + 1}: ${c.question}\nA${i + 1}: ${c.answer}`).join('\n\n')
      } else if (activeTab === 'quiz') {
        textToCopy = result.map((q: any, i: number) => `${i + 1}. ${q.question}\n${q.options.map((o: string, j: number) => `   ${String.fromCharCode(97 + j)}) ${o}${j === q.answerIndex ? ' (Correct)' : ''}`).join('\n')}`).join('\n\n')
      }
    }
    navigator.clipboard.writeText(textToCopy)
    toast.success('Copied to clipboard!')
  }

  const handleSummarize = async () => {
    if (!inputText.trim()) return
    setIsGenerating(true)
    try {
      const { text } = await blink.ai.generateText({
        prompt: `Summarize the following lecture notes into a structured, easy-to-read summary with bullet points and key takeaways:\n\n${inputText}`
      })
      setResult(text)
      toast.success('Summary generated!')
    } catch (error) {
      toast.error('Failed to generate summary')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleFlashcards = async () => {
    if (!inputText.trim()) return
    setIsGenerating(true)
    try {
      const { object } = await blink.ai.generateObject({
        prompt: `Create 5 study flashcards (Question and Answer) based on these notes:\n\n${inputText}`,
        schema: {
          type: 'object',
          properties: {
            flashcards: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  question: { type: 'string' },
                  answer: { type: 'string' }
                }
              }
            }
          }
        }
      })
      setResult(object.flashcards)
      toast.success('Flashcards generated!')
    } catch (error) {
      toast.error('Failed to generate flashcards')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleQuiz = async () => {
    if (!inputText.trim()) return
    setIsGenerating(true)
    try {
      const { object } = await blink.ai.generateObject({
        prompt: `Generate a 3-question multiple choice quiz based on these notes. Include the correct answer index for each question:\n\n${inputText}`,
        schema: {
          type: 'object',
          properties: {
            quiz: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  question: { type: 'string' },
                  options: { type: 'array', items: { type: 'string' } },
                  answerIndex: { type: 'number' }
                }
              }
            }
          }
        }
      })
      setResult(object.quiz)
      toast.success('Quiz generated!')
    } catch (error) {
      toast.error('Failed to generate quiz')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">
            Smart Study Arsenal
          </h2>
          <p className="text-muted-foreground mt-1">
            Convert your raw notes into powerful study materials in seconds.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Input Area */}
        <Card className="lg:col-span-3 rounded-[2rem] border shadow-sm bg-card/50 backdrop-blur-sm overflow-hidden">
          <CardHeader className="px-8 pt-8 pb-4">
            <CardTitle className="text-xl font-display">Input Hub</CardTitle>
            <CardDescription>Paste your lecture notes or textbook snippets here</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8 space-y-6">
            <Textarea
              placeholder="Start typing or paste notes here..."
              className="min-h-[400px] rounded-2xl border-primary/10 focus-visible:ring-primary text-base leading-relaxed bg-background/50 resize-none p-6"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ToolButton
                title="Summarizer"
                icon={FileText}
                active={activeTab === 'summarizer'}
                onClick={() => { setActiveTab('summarizer'); setResult(null); }}
              />
              <ToolButton
                title="Flashcards"
                icon={Zap}
                active={activeTab === 'flashcards'}
                onClick={() => { setActiveTab('flashcards'); setResult(null); }}
              />
              <ToolButton
                title="Quiz Simulator"
                icon={BrainCircuit}
                active={activeTab === 'quiz'}
                onClick={() => { setActiveTab('quiz'); setResult(null); }}
              />
            </div>
            <Button
              size="lg"
              className="w-full h-14 rounded-2xl font-bold gap-3 text-lg shadow-xl shadow-primary/20"
              disabled={isGenerating || !inputText.trim()}
              onClick={() => {
                if (activeTab === 'summarizer') handleSummarize()
                if (activeTab === 'flashcards') handleFlashcards()
                if (activeTab === 'quiz') handleQuiz()
              }}
            >
              {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
              Generate {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </Button>
          </CardContent>
        </Card>

        {/* Output Area */}
        <Card className="lg:col-span-2 rounded-[2rem] border shadow-xl bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/10 min-h-[600px] flex flex-col">
          <CardHeader className="px-8 pt-8 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-display">Result</CardTitle>
              <CardDescription>AI-Generated study content</CardDescription>
            </div>
            {result && (
              <div className="flex gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full h-10 w-10 border border-primary/10 bg-background/50"
                      onClick={handleCopy}
                      aria-label="Copy to clipboard"
                    >
                      <Copy className="w-4 h-4 text-primary" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copy to clipboard</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full h-10 w-10 border border-primary/10 bg-background/50"
                      aria-label="Download results"
                    >
                      <Download className="w-4 h-4 text-primary" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Download results</TooltipContent>
                </Tooltip>
              </div>
            )}
          </CardHeader>
          <CardContent className="px-8 pb-8 flex-1 flex flex-col">
            {!result ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                  <Sparkles className="w-10 h-10" />
                </div>
                <p className="font-medium text-lg">Waiting for Magic...</p>
                <p className="text-sm max-w-xs">Paste your notes and click generate to see the AI magic happen here.</p>
              </div>
            ) : (
              <div className="flex-1 space-y-6 animate-fade-in overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
                {activeTab === 'summarizer' && (
                  <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 leading-relaxed whitespace-pre-wrap">
                    {result}
                  </div>
                )}
                {activeTab === 'flashcards' && (
                  <div className="space-y-4">
                    {result.map((card: any, i: number) => (
                      <Card key={i} className="rounded-2xl border-primary/10 bg-background/50 group hover:shadow-md transition-all">
                        <CardContent className="p-5 space-y-3">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest">Question {i + 1}</p>
                          <p className="font-bold text-foreground">{card.question}</p>
                          <div className="pt-3 border-t border-dashed">
                            <p className="text-xs font-bold text-secondary uppercase tracking-widest">Answer</p>
                            <p className="text-sm text-muted-foreground mt-1">{card.answer}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
                {activeTab === 'quiz' && (
                  <div className="space-y-6">
                    {result.map((item: any, i: number) => (
                      <div key={i} className="space-y-3">
                        <p className="text-sm font-bold flex gap-2">
                          <span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">{i + 1}</span>
                          {item.question}
                        </p>
                        <div className="space-y-2 pl-8">
                          {item.options.map((opt: string, j: number) => (
                            <div key={j} className={cn(
                              "p-3 rounded-xl border text-sm transition-all",
                              j === item.answerIndex
                                ? "bg-secondary/10 border-secondary/30 text-secondary font-bold"
                                : "bg-background/50 border-border"
                            )}>
                              {opt}
                              {j === item.answerIndex && <CheckCircle2 className="w-4 h-4 inline ml-2" />}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ToolButton({ title, icon: Icon, active, onClick }: { title: string, icon: any, active: boolean, onClick: () => void }) {
  return (
    <button
      className={cn(
        "p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all duration-300",
        active
          ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
          : "bg-muted/50 border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
      onClick={onClick}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
    </button>
  )
}
