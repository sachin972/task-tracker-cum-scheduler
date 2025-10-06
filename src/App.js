// import logo from './logo.svg';
import "./App.css";
import Header from "./Components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Documentation from "./Pages/Documentation";
import Project from "./Pages/Project";
import Home from "./Pages/Home";
import Footer from "./Components/Footer";

function App() {
  return (
    <Router>
      <div className="">
        <Header />
      </div>
      <div className="h-full">
        <Routes>
          <Route Component={Home} path="/" />
          <Route Component={Documentation} path="/documentation" />
          <Route Component={Project} path="/project" />
        </Routes>
      </div>
      <div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
