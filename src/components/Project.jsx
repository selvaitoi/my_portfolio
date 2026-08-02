import React, { useState, useEffect, useRef } from 'react';
import img1 from '../assets/projects/image-1.png';
import img2 from '../assets/projects/image-2.png';
import img3 from '../assets/projects/image-3.png';
import img4 from '../assets/projects/image-4.png';

const projects = [
  {
    name: 'AVELI — CYBERSECURITY PLATFORM',
    title: (
      <>
        AVELI <span className="font-light italic text-gray-300 lowercase font-serif">—</span><br />
        CYBERSECURITY PLATFORM
      </>
    ),
    description: "Built a multi-tenant enterprise IAM & Email Security platform with zero-trust architecture. Implemented OAuth2/OIDC, SSO, MFA, and OPA policy enforcement for fine-grained access control across organizations.",
    image: img1,
    liveUrl: "https://app.aveli.io",
    stack: "Go · Next.js · OPA · FastAPI"
  },
  {
    name: 'TELEDOCTOR PLATFORM',
    title: (
      <>
        TELEDOCTOR <br />
        PLATFORM
      </>
    ),
    description: "Developed a scalable telemedicine platform with virtual consultations and PCI-compliant payments. Built real-time video, appointment management, and secure patient data handling with a robust multi-service backend.",
    image: img2,
    liveUrl: "https://teledoctor.life",
    stack: "Next.js · Nest.js · TypeScript"
  },
  {
    name: 'VARAI — TASK & FILE SYNC',
    title: (
      <>
        VARAI <span className="font-light italic text-gray-300 lowercase font-serif">—</span><br />
        TASK & FILE SYNC
      </>
    ),
    description: "Built a cross-platform task management system with real-time folder synchronization via Electron and rclone. Delivers seamless file sync across devices with an intuitive desktop UI and cloud backend.",
    image: img3,
    liveUrl: "https://app.varai.io",
    stack: "Next.js · Nest.js · Electron"
  },
  {
    name: 'WHAPS — WHATSAPP AUTOMATION',
    title: (
      <>
        WHAPS <span className="font-light italic text-gray-300 lowercase font-serif">—</span><br />
        WHATSAPP AUTOMATION
      </>
    ),
    description: "Built a high-volume WhatsApp business automation platform with scheduling, templating, and analytics. Enables businesses to manage campaigns, automate responses, and track engagement at scale.",
    image: img4,
    liveUrl: "https://whaps.in",
    stack: "Node.js · PHP Laravel · MySQL"
  }
];

const Project = () => {
  return (
    <div id="project" className="bg-[#050505] w-full text-white pt-10 md:pt-20 pb-24 px-6 md:px-16">

      {/* Top Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start w-full z-10 gap-12 lg:gap-0 mb-20 lg:mb-32">

        {/* Left Giant Title */}
        <div className="w-full lg:w-7/12 overflow-visible">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[0.9] uppercase flex items-center gap-3 whitespace-nowrap">
            Selected
            <span className="font-light italic text-gray-300 lowercase font-serif pr-4 pt-2 md:pt-4">work</span>
          </h2>
        </div>

        {/* Right Description */}
        <div className="w-full lg:w-4/12 flex flex-col items-start lg:mt-4">
          <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-8">
            Real products. Real users. Each project solved a hard problem, scaled under pressure, and shipped to production — not just a portfolio piece.
          </p>
          {/* <button className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black font-medium text-xs md:text-sm hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors flex items-center gap-2">
            Read More
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </button> */}
        </div>
      </div>

      {/* Projects List - Alternating Layout */}
      <div className="flex flex-col gap-24 lg:gap-40 w-full">
        {projects.map((proj, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div key={proj.name} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center justify-between gap-12 lg:gap-16 w-full group`}>

              {/* Image Side */}
              <div className="w-full lg:w-6/12 overflow-hidden relative bg-[#111] rounded-sm">
                <img
                  src={proj.image}
                  alt={proj.name}
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-5/12 flex flex-col items-start">
                <span className="text-[#ccff00] text-xs md:text-sm font-bold tracking-widest uppercase mb-4">
                  0{idx + 1}
                </span>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-white leading-[1.1] uppercase mb-6">
                  {proj.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-4">
                  {proj.description}
                </p>
                {proj.stack && (
                  <p className="text-[#ccff00] text-xs font-medium tracking-widest uppercase mb-8">{proj.stack}</p>
                )}

                <div className="flex items-center gap-4 flex-wrap">
                  <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black text-xs md:text-sm font-medium hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors inline-flex items-center gap-2">
                    Live Demo
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
                  <a href="https://github.com/selvasivam" target="_blank" rel="noopener noreferrer" className="cursor-pointer px-6 py-2.5 rounded-full border border-white/30 text-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2">
                    GitHub
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Project;
