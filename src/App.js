import './App.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import TextForm from './components/TextForm';
import About from './components/About';
import React, { useState } from 'react';
import Alert from './components/Alert';
import Navbar from './Navbar';

function App() {
  const [mode, setMode] = useState("dark");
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

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      showAlert("Dark mode has been enabled", "Success");
    } else {
      setMode("light");
      showAlert("Light mode has been enabled", "Success");
    }
  };

  return (
    // <>
    // <nav className='App'>
    // <h1>My First React App</h1>
    // <li>Home</li>
    // <li>About</li>
    // <li>Contact</li>
    // </nav>
    // <div className="container">
    //   <h1>Hello, {name}!</h1>
    //   <h2>Welcome to My React App</h2>
    //   <p>This is a simple React application.</p>
    // </div>

    // </>

    <Router>
      <Navbar
        title="My Application"
        firstLink="About"
        mode={mode}
        toggleMode={toggleMode}
      />
      <Alert alert={alert} />
      <div className="container my-3">
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/" element={
            <TextForm showAlert={showAlert} heading="Enter text to be Analyzed"/>
          }/>
        </Routes>
        {/* <TextForm showAlert={showAlert} heading="Enter text to be Analyzed" />
        <About /> */}
      </div>
    </Router>
  );
}

export default App;
