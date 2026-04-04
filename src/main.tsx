import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'sonner'
import { BlinkProvider, BlinkAuthProvider } from '@blinkdotnew/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import App from './App'
import './index.css'

function getProjectId(): string {
  const envId = import.meta.env.VITE_BLINK_PROJECT_ID
  if (envId) return envId
  const hostname = window.location.hostname
  const match = hostname.match(/^([^.]+)\.sites\.blink\.new$/)
  if (match) return match[1]
  return 'unigenius-ai-app-nj5fkte3'
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BlinkProvider 
      projectId={getProjectId()}
      publishableKey={import.meta.env.VITE_BLINK_PUBLISHABLE_KEY}
    >
      <BlinkAuthProvider>
        <TooltipProvider delayDuration={0}>
          <Toaster position="top-right" richColors />
          <App />
        </TooltipProvider>
      </BlinkAuthProvider>
    </BlinkProvider>
  </React.StrictMode>,
)
