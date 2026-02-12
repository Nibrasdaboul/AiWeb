import React from 'react'
import { 
  Plus, 
  Search, 
  BookOpen, 
  MoreVertical, 
  Trash2, 
  FileText,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { blink } from '@/lib/blink'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const initialNotes = [
  { id: '1', title: 'Big O Notation & Complexity', course: 'Algorithms', date: 'Feb 09, 2026', preview: 'Analyzing time and space complexity for various sorting algorithms...', type: 'Lecture' },
  { id: '2', title: 'Virtual Memory & Paging', course: 'OS', date: 'Feb 08, 2026', preview: 'Explaining how modern OS handles large memory spaces using paging tables...', type: 'Review' },
  { id: '3', title: 'SQL Joins & Optimization', course: 'Databases', date: 'Feb 05, 2026', preview: 'Deep dive into inner, outer, and cross joins with execution plan analysis...', type: 'Lab' },
]

export default function Notes() {
  const [notes, setNotes] = React.useState(initialNotes)
  const [search, setSearch] = React.useState('')

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">
            Academic Vault
          </h2>
          <p className="text-muted-foreground mt-1">
            Store and organize your study materials with AI-enhanced searching.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search in notes..." 
              className="pl-10 rounded-xl bg-background border-primary/10 h-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button className="rounded-xl h-11 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" />
            Create Note
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <Card key={note.id} className="rounded-[2rem] border shadow-sm hover:shadow-xl transition-all duration-300 group bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col">
            <CardHeader className="p-8 pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <FileText className="w-6 h-6" />
                </div>
                <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="rounded-full text-[10px] font-bold tracking-widest uppercase py-0.5 px-2">
                    {note.course}
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {note.date}
                  </span>
                </div>
                <CardTitle className="text-xl font-display group-hover:text-primary transition-colors">{note.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-8 py-2 flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {note.preview}
              </p>
            </CardContent>
            <div className="px-8 pb-8 pt-4 flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl h-10 flex-1 font-bold gap-2">
                Open <ChevronRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 border border-primary/10 hover:bg-primary/5">
                <Trash2 className="w-4 h-4 text-destructive/70" />
              </Button>
            </div>
          </Card>
        ))}

        {/* Upload State */}
        <button className="rounded-[2rem] border border-dashed border-primary/20 p-8 min-h-[250px] flex flex-col items-center justify-center text-center gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all group">
          <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-lg font-display">Upload Syllabus</h4>
            <p className="text-sm text-muted-foreground max-w-[200px]">Let AI index your files for smart searching.</p>
          </div>
        </button>
      </div>
    </div>
  )
}
