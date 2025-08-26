'use client';

import { useEffect, useRef } from "react";
import { FaPlaneDeparture } from "react-icons/fa6";
import Header from "../components/Header"

export default function Home() {
  
  useEffect(() => {
    document.body.style.overflow = "hidden";

    function changeProfessions(){
      const professionDiv = document.getElementById("professions");
      if (!professionDiv) return;
      
      const professions = ["Fullstack Developer", "UI Designer", "Photographer", "Videographer", "Video Editor", "Software Engineer"]
      const textInterval = 3000
      const durationAmount: number = 500

      let currentIndex = 0;
      professionDiv.innerHTML = professions[currentIndex];
      professionDiv.style.opacity = "1";

      const cycleProfessions = () => {
        professionDiv.style.opacity = "0";
        setTimeout(() => {
          currentIndex = (currentIndex + 1) % professions.length;
          professionDiv.innerHTML = professions[currentIndex];
          professionDiv.style.opacity = "1";
        }, durationAmount);
      };

      setInterval(cycleProfessions, textInterval);
  }

    changeProfessions();

  }, []);

  return (
    <div className="relative w-dvw h-dvh font-sans">
      <div className="flex flex-col justify-center mr-[10%] items-start ml-[10%] h-full">
        <div className="w-full text-left">
          <h1 className="md:text-8xl sm:text-7xl text-4xl font-serif text-left">Interface.</h1>
          <h1 className="md:text-8xl sm:text-7xl text-4xl font-serif mb-4 ml-8 -mt-2 text-left">Outer Space.</h1>
        </div>
        <div className="flex flex-row items-center justify-start space-x-4 w-full text-left">
          <h2 className="md:text-xl text-sm font-sans font-bold text-left">Steven Simbolon</h2>
          <h3 className="text-white/50 text-left bg-white/20 p-1 px-3 rounded-2xl transition-opacity duration-300" id="professions">Fullstack Developer</h3>
          {/* Set later */}

        </div>
        <div className="w-full text-left">
          <p className="max-w-140 md:text-xl text-sm" id="desc">
            Hello! I’m Steven, a Software Engineering student from Bandung,
            Indonesia. I currently study in the Indonesian University of
            Education. I am currently on my third year. My passion is UI 
            design, photography, engineering, and generally seeing how 
            things work. I'm also a big fan of aviation <FaPlaneDeparture className="inline ml-1"/>
          </p>
          <div className="flex flex-col underline gap-2 md:text-xl text-sm mt-4">
            <div className="flex gap-4">
              <a className="text-button" href="">Here are my qualifications.</a>
              <a className="text-button" href="">My Projects</a>
            </div>
            <div className="flex gap-4">
              <a className="text-button" href="">Skills</a>
              <a className="text-button" href="">Certifications</a>
              <a className="text-button" href="">Biodata</a>
              <a className="text-button" href="">Gallery</a>
            </div>
          </div>
          </div>
      </div>

      <div
        className="flex flex-col items-end fixed right-0 top-0 h-full w-dvw -z-50 lg:opacity-100 opacity-10 transition-opacity duration-300 ease-in-out select-none pointer-events-none"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src="image.png"
          className="right-0 object-top object-contain h-auto max-h-none pointer-events-none select-none"
          style={{
            maxWidth: "none",
            width: "auto",
            height: "895px",
            userSelect: "none",
            WebkitUserSelect: "none",
            MozUserSelect: "none",
            msUserSelect: "none",
          }}
          alt=""
          draggable={false}
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
