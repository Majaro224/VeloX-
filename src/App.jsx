import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ReserveModal from './components/ReserveModal'
import Landing from './pages/Landing'
import Configurator from './pages/Configurator'

function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onReserveClick={() => setModalOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/configure" element={<Configurator onReserveClick={() => setModalOpen(true)} />} />
        </Routes>
      </main>

      <Footer />

      <ReserveModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}

export default App
