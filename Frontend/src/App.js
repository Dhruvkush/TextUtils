// import logo from './logo.svg';
import "./App.css";
import Navbar from "./components/Navbar";
import Textform from "./components/Textform";
import About from "./components/About";
import { useState,useEffect } from "react";
import Alert from "./components/Alert";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  // it is called root component because it renders all child compo.. adn it is top level
 
  const [mode, setMode] = useState(() => {
  return localStorage.getItem("mode") || "light"; 
});

useEffect(() => {
  document.body.style.backgroundColor =
    mode === "dark" ? "#06191e" : "white";
}, [mode]);

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const removeBodyClasses = ()=>{
    document.body.classList.remove('bg-light')
    document.body.classList.remove('bg-dark')
    document.body.classList.remove('bg-warning')
    document.body.classList.remove('bg-danger')
    document.body.classList.remove('bg-success')
  }

 
const toggleMode = () => {
  removeBodyClasses();

  if (mode === "light") {
    setMode("dark");
    localStorage.setItem("mode", "dark");

    document.body.style.backgroundColor = "#06191e";
    showAlert("Dark mode has been enabled", "success");
  
  } else {
    setMode("light");
    localStorage.setItem("mode", "light");

    document.body.style.backgroundColor = "white";
    showAlert("Light mode has been enabled", "success");
  }
};


  return (
    <>
      <Router>
        <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />

        <div className="container my-3">
          <Routes>

            <Route path="/" element={<Textform showAlert={showAlert} heading="Analyze, Transform & Refine Your Text " mode={mode} />
            }
            />

            <Route path="/about" element={<About mode={mode} />
             }
            />

          </Routes>
        </div>

      </Router>
    </>
  );
}

export default App;
