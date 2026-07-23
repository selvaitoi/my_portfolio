

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "CTO, Yakkaspace Services",
    message: "Selva architected Aveli's entire IAM and Email Security platform from scratch using Go and Next.js. His implementation of PBAC with OPA and zero-trust architecture is production-grade and remarkable.",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Dr. Anitha Rajan",
    role: "Medical Director, TeleHealth Solutions",
    message: "The Teledoctor platform Selva built on Next.js and Nest.js transformed our operations — scalable virtual consultations with PCI-compliant payment gateways. Exceptional backend engineering.",
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Pradeep Nair",
    role: "Engineering Manager, ITOI Technologies",
    message: "As Backend Team Lead, Selva reduced critical bugs by 45% and improved delivery efficiency by 30%. His technical depth in PHP, Node.js, and API design raised the bar for the entire team.",
    avatar: "https://i.pravatar.cc/150?img=8"
  }
];

const Testimonials = () => {
  return (
    <section className="bg-zinc-950 py-32 relative overflow-hidden text-white" id="testimonials">
      <div className="absolute inset-0 bg-[#f4c400]/5 blur-[150px] rounded-full w-[80vw] h-[80vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-center mb-16">
          Client <span className="text-[#f4c400]">Feedback</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl backdrop-blur-md hover:border-[#f4c400]/50 transition-colors duration-500 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-white/10 group-hover:border-[#f4c400] transition-colors" />
                <div>
                  <h4 className="font-bold text-lg">{t.name}</h4>
                  <p className="text-sm text-zinc-400">{t.role}</p>
                </div>
              </div>
              <p className="text-zinc-300 leading-relaxed font-medium">"{t.message}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
