import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import Paste from './Components/Paste'
import ViewPaste from './Components/ViewPaste'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/60 via-slate-950 to-slate-950" />
        <div className="relative mx-auto min-h-screen max-w-6xl px-4 pb-14 sm:px-6">
          <Navbar />
          <main className="py-10 sm:py-14">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pastes" element={<Paste />} />
              <Route path="/pastes/:pasteId" element={<ViewPaste />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
