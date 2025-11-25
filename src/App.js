import logo from './logo.svg';
import './App.css';
import Header from './components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';


function App() {
  return (
    <div className="App">
      <Header />
      
        <Routes>
          <Route path='/' element={<Home />} />
          {/* <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} /> */}
        </Routes>
     
    </div>
  );
}

export default App;
