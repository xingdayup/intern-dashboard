import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ApplicationsProvider } from '@/contexts/ApplicationsContext'
import { LearningProvider } from '@/contexts/LearningContext'
import { ResumesProvider } from '@/contexts/ResumesContext'
import { InterviewsProvider } from '@/contexts/InterviewsContext'
import { Sidebar } from '@/components/layout/Sidebar'
import Dashboard from '@/pages/Dashboard'
import Applications from '@/pages/Applications'
import Learning from '@/pages/Learning'
import Resumes from '@/pages/Resumes'
import Interviews from '@/pages/Interviews'
import Settings from '@/pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <ApplicationsProvider>
        <LearningProvider>
          <ResumesProvider>
            <InterviewsProvider>
              <div className="flex h-screen">
                <Sidebar />
                <main className="flex-1 overflow-auto">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/learning" element={<Learning />} />
                    <Route path="/resumes" element={<Resumes />} />
                    <Route path="/interviews" element={<Interviews />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </main>
              </div>
            </InterviewsProvider>
          </ResumesProvider>
        </LearningProvider>
      </ApplicationsProvider>
    </BrowserRouter>
  )
}
