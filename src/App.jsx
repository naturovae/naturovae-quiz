import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Quiz from "./pages/Quiz.jsx";
import Results from "./pages/Results.jsx";
import Review from "./pages/Review.jsx";
import Confusions from "./pages/Confusions.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-nat-bg text-nat-ink">
      <header className="sticky top-0 border-b border-nat-line bg-nat-olive text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link to="/" className="font-semibold tracking-tight">
            Naturovae <span className="text-nat-pollenText">Quiz</span>
          </Link>

          <nav className="text-sm">
            <Link className="text-white/90 hover:text-white" to="/">
              Accueil
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz/:level" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/review/:level" element={<Review />} />
          <Route path="/confusions/:level" element={<Confusions />} />
        </Routes>
      </main>
    </div>
  );
}
