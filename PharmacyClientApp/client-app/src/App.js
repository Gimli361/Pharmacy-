import React, { useState } from "react";
import './App.css';

import BarcodeLookup from './BarcodeLookup'
import Login from './Login'


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div className="App">
      <div>
      {isLoggedIn ? (
        <div>
        <h1>İlaç Barkod Sorgulama</h1>
      
      <BarcodeLookup></BarcodeLookup>
      </div>
      
      ) : (
      <Login onLogin={setIsLoggedIn} />
      

      )}
    </div>
      
      

    </div>
  );
}

export default App;
