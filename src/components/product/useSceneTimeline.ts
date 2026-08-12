"use client";



import { useEffect, useState } from "react";



/** ~1.1s per step — full story in ~5.5s */

export const SCENE_STEP_MS = 1100;



export function useSceneTimeline(stepCount: number, msPerStep = SCENE_STEP_MS) {

  const [step, setStep] = useState(0);



  useEffect(() => {

    setStep(0);

    const timer = setInterval(() => {

      setStep((s) => (s + 1) % stepCount);

    }, msPerStep);

    return () => clearInterval(timer);

  }, [stepCount, msPerStep]);



  return step;

}



export function useTypewriter(text: string, active: boolean, speed = 6) {

  const [display, setDisplay] = useState("");



  useEffect(() => {

    if (!active) {

      setDisplay("");

      return;

    }

    setDisplay("");

    let i = 0;

    const timer = setInterval(() => {

      i += 1;

      setDisplay(text.slice(0, i));

      if (i >= text.length) clearInterval(timer);

    }, speed);

    return () => clearInterval(timer);

  }, [text, active, speed]);



  return display;

}

