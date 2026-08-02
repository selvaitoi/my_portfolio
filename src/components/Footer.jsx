import { useRef, useState } from 'react';

const Footer = () => {
  const nameRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = (e) => {
    const rect = nameRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, visible: true });
  };

  const handleMouseLeave = () => setSpotlight(s => ({ ...s, visible: false }));

  return (
    <footer className="relative bg-black text-white overflow-hidden">

      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Glowing orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #ccff00 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, #4444ff 0%, transparent 70%)', filter: 'blur(80px)' }} />
        {/* Dot grid */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        {/* Top border glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ccff00]/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 pt-20 pb-8 flex flex-col h-full">

        {/* Top CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-16 gap-10">
          <div>
            <p className="text-gray-500 text-xs tracking-[0.3em] uppercase mb-4">Available for work</p>
            <a href="mailto:contact.selvasivam@gmail.com" className="text-2xl md:text-4xl lg:text-5xl font-light hover:text-[#ccff00] transition-colors duration-500 break-all">
              contact.selvasivam@gmail.com
            </a>
          </div>
          <a href="#contact" className="shrink-0 group flex items-center gap-3 border border-white/20 hover:border-[#ccff00] px-8 py-4 rounded-full transition-all duration-500 hover:bg-[#ccff00]/5">
            <span className="text-sm font-medium tracking-widest uppercase group-hover:text-[#ccff00] transition-colors">Get in touch</span>
            <svg className="w-4 h-4 group-hover:text-[#ccff00] transition-all duration-300 group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </div>

        {/* Middle — Nav + Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-10 gap-8">
          {/*  */}
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="https://wa.me/917010044228" target="_blank" rel="noopener noreferrer" className="hover:text-[#ccff00] transition-colors tracking-wider">WhatsApp</a>
            <a href="https://linkedin.com/in/selva-sivam-b-30943b301" target="_blank" rel="noopener noreferrer" className="hover:text-[#ccff00] transition-colors tracking-wider">LinkedIn</a>
            <a href="https://github.com/selvasivam" target="_blank" rel="noopener noreferrer" className="hover:text-[#ccff00] transition-colors tracking-wider">GitHub</a>
          </div>
        </div>

        {/* Giant Name with Spotlight */}
        <div
          ref={nameRef}
          className="flex-1 flex items-center justify-center py-8 overflow-hidden relative cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Dark base text */}
          <h1 className="text-[10vw] font-black leading-none tracking-tighter select-none whitespace-nowrap text-white/10">
            SELVA SIVAM
          </h1>
          {/* Spotlight revealed text */}
          <h1
            className="absolute text-[10vw] font-black leading-none tracking-tighter select-none whitespace-nowrap text-white transition-opacity duration-300"
            style={{
              opacity: spotlight.visible ? 1 : 0,
              WebkitMaskImage: spotlight.visible
                ? `radial-gradient(circle 180px at ${spotlight.x}% ${spotlight.y}%, black 0%, transparent 100%)`
                : 'none',
              maskImage: spotlight.visible
                ? `radial-gradient(circle 180px at ${spotlight.x}% ${spotlight.y}%, black 0%, transparent 100%)`
                : 'none',
            }}
          >
            SELVA SIVAM
          </h1>
          {/* Lime glow follow */}
          {spotlight.visible && (
            <div
              className="absolute pointer-events-none rounded-full"
              style={{
                width: '300px',
                height: '300px',
                left: `calc(${spotlight.x}% - 150px)`,
                top: `calc(${spotlight.y}% - 150px)`,
                background: 'radial-gradient(circle, rgba(204,255,0,0.08) 0%, transparent 70%)',
                filter: 'blur(20px)',
              }}
            />
          )}
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/5 text-xs text-gray-600 gap-4">
          <p>© {new Date().getFullYear()} Selva Sivam. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
