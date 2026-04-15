import { useState } from "react";
import "./Slider.css";
import { sliderItems } from "../data";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Slider() {
    const [slideIndex, setSlideIndex] = useState(0);

    const handleClick = (direction) => {
        if (direction === "left") {
            setSlideIndex(slideIndex > 0 ? slideIndex - 1 : 2);
        } else {
            setSlideIndex(slideIndex < 2 ? slideIndex + 1 : 0);
        }
    };

    return (
        <div className="sliderContainer">
            <div className="arrow left" onClick={() => handleClick("left")}>
                <FaArrowLeft />
            </div>
            <div className="wrapper" style={{ transform: `translateX(${slideIndex * -100}vw)` }}>
                {sliderItems.map((item) => (
                    <div className="slide" style={{ backgroundColor: `#${item.bg}` }} key={item.id}>
                        <div className="imgContainer">
                            <img className="sliderImage" src={item.img} alt="" />
                        </div>
                        <div className="infoContainer">
                            <h1 className="sliderTitle">{item.title}</h1>
                            <p className="sliderDesc">{item.desc}</p>
                            <button className="sliderButton">SHOW NOW</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="arrow right" onClick={() => handleClick("right")}>
                <FaArrowRight />
            </div>
        </div>
    );
}
