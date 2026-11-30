
import Header from './components/Header'
import Hero from "./components/Hero"
import LearningSteps from "./components/home/learningSteps.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-alfabeto-cream">
      <Header />
        <Hero />
        <LearningSteps />
    </div>
  )
}
