import { useState } from "react";
import "./Carousel.css";
import { carouselData } from "./CarouselData";

export default function Carousel (props) {

  const [current, setCurrent] = useState(0);

  function handlePreviousDisplay() {
    if (current === 0) {
    setCurrent(carouselData.length - 1);
  } else {
    setCurrent(current - 1);
  }
}

  function handleNextDisplay() {
    if (current === carouselData.length - 1) {
        setCurrent(0);
    } else {
     setCurrent(current + 1);
    }
  }

    return (
         <div className = "carousel">
            <div className = "carousel_container">
                
                <div className = "carousel_card"> 
                    <img className="carousel_image" src={carouselData[current].images} alt= ""/>

                     <div className = "carousel_display"> 
                        <h2 className = "carousel_description">
                            {carouselData[current].description}</h2></div>
            </div> 

        <div className = "left_arrow" onClick = {handlePreviousDisplay}>{"<"}</div>
        <div className = "right_arrow" onClick = {handleNextDisplay}>{">"}</div>
       </div>
    </div>
       
    );
}