import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Scene3D from './components/Scene3D'

function App() {
  return (
    <main className="relative min-h-screen bg-[#080b14]">

      <Scene3D />

      <div className="relative z-10">
        <Navbar />
        <Hero />
      </div>

    </main>
  )
}

export default App