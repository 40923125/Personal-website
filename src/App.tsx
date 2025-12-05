import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import TraditionalProcessing from './components/TraditionalProcessing';
import Casting from './components/Casting';
import Lathe from './components/Lathe';
import MillingMachine from './components/MillingMachine';
import MechanicalDrawing from './components/MechanicalDrawing';
import AutomaticControl from './components/AutomaticControl';
import ProgrammableLogicControl from './components/ProgrammableLogicControl';
import Programming from './components/Programming';
import CapsuleProject from './components/CapsuleProject';
import ResearchProject from './components/ResearchProject';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Navigation />

        <Routes>
          {/* 🏠 首頁內容 */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Certificates />
                <Footer />
              </>
            }
          />

          {/* 🔧 Traditional Processing 獨立頁面 */}
          <Route
            path="/traditional-processing"
            element={<TraditionalProcessing />}
          />

          {/* 🔥 Casting 獨立頁面 */}
          <Route
            path="/casting"
            element={<Casting />}
          />

          {/* 🔧 Lathe 獨立頁面 */}
          <Route
            path="/lathe"
            element={<Lathe />}
          />

          {/* ⚙️ Milling Machine 獨立頁面 */}
          <Route
            path="/milling-machine"
            element={<MillingMachine />}
          />

          {/* 📄 Mechanical Drawing 獨立頁面 */}
          <Route
            path="/mechanical-drawing"
            element={<MechanicalDrawing />}
          />

          {/* 🖥️ Automatic Control 獨立頁面 */}
          <Route
            path="/automatic-control"
            element={<AutomaticControl />}
          />

          {/* 🤖 Programmable Logic Control 獨立頁面 */}
          <Route
            path="/programmable-logic-control"
            element={<ProgrammableLogicControl />}
          />

          {/* 💻 Programming 獨立頁面 */}
          <Route
            path="/programming"
            element={<Programming />}
          />

          {/* 🎓 Capstone Project 獨立頁面 */}
          <Route
            path="/capstone-project"
            element={<CapsuleProject />}
          />

          {/* 🔬 Research Project 獨立頁面 */}
          <Route
            path="/research-project"
            element={<ResearchProject />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;