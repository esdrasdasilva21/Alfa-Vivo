
  import { BrowserRouter, Routes, Route } from "react-router";

  import Header from "./components/Header";
  import Hero from "./components/Hero";
  import LearningSteps from "./components/home/learningSteps.jsx";
  import LettersPage from "./pages/LettersPage.jsx";
  import LetterPage from "./pages/LetterPage.jsx";

  function HomePage() {
    return (
      <>
        <Hero />
        <LearningSteps />
      </>
    );
  }

  export default function App() {
    return (
      <BrowserRouter>
        <div className="min-h-screen bg-alfabeto-cream">
          <Header />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/letras" element={<LettersPage />} />
            <Route path="/letras/:letter" element={<LetterPage />}/>
          </Routes>
        </div>
      </BrowserRouter>
    );
  }
