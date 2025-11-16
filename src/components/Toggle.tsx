"use client";
import { useState } from "react";
import "@/app/styles/toggle.css";

interface Toggle {
    /* className?: string; */
    onToggle?: () => void; // this is a function
    isToggledColor?: string;
    isUntoggledColor?: string;
}

export default function Toggle({onToggle, isToggledColor, isUntoggledColor}: Toggle) {

    const [toggled, setOnToggle] = useState(false); // usestate to keep track of the toggle state
    
    return (
        <>
        <div className="toggle-container">
            <div className="toggle-options-wrapper">
                <input type="radio" name="toggle" id="option1" defaultChecked />
                <label htmlFor="option1" className="toggle-option"></label>

                <input type="radio" name="toggle" id="option2" />
                <label htmlFor="option2" className="toggle-option"></label>
            </div>
        </div>


        </>
    )
}