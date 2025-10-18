"use client";
// @ts-ignore: CSS side-effect import has no type declarations
import "./styles/style.css";
import { useState, useEffect } from "react";

export default function Home() {
  const [mode, setMode] = useState<"light" | "dark">("light");

  return (
    <>
      <div className="container">
        <div className="panel-bar">
          
        </div>
      </div>
    </>
  )
}