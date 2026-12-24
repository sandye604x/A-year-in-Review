import { useState } from 'react'
import Carousel from "./components/Carousel";
import './App.css'

function App() {
  

  return (
   
        <div className="App">
          <header classname="text-align-center">
            <h1>A year in Review</h1>
          <div className = "gradient-text">
            <p> 2026 </p>
          </div>
            </header>

        <section>
          <div className="carousel">
            <Carousel />
          </div>
        </section>
       
         </div>
       
       
  );
}

export default App;
