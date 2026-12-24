import "./Carousel.css";
import { carouselData } from "./CarouselData";

export default function Carousel (props) {
    return (
      
         <div className = "carousel-container">
          {carouselData.map(function(image, index) {
          return (
          <div key={index}> 
          <img src={image.images}
          alt = {image.description} />
          </div>
         );
          })}
         </div>
       
    );
}