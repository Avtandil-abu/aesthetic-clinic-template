import React, { useEffect } from 'react';

const services = [
  { title: "Gynecology Fillers", price: "GEL 675.00", img: "https://static.wixstatic.com/media/nsplsh_416f4c2d6d567870726d6b~mv2_d_3456_5184_s_4_2.jpg/v1/fill/w_980,h_551,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/nsplsh_416f4c2d6d567870726d6b~mv2_d_3456_5184_s_4_2.jpg" },
  { title: "Laser Hair removal", price: "GEL 140.00", img: "https://static.wixstatic.com/media/ba4b34_255874cf10a64271815efc6b01259b91~mv2.png/v1/fill/w_980,h_551,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/ba4b34_255874cf10a64271815efc6b01259b91~mv2.png" },
  { title: "Filler Injections", price: "GEL 460.00", img: "https://static.wixstatic.com/media/ba4b34_2c1607a8abcf48cca5445287e12b11ce~mv2.jpg/v1/fill/w_980,h_551,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ba4b34_2c1607a8abcf48cca5445287e12b11ce~mv2.jpg" },
  { title: "Face Botox", price: "GEL 220.00", img: "https://static.wixstatic.com/media/11062b_cea61e08f3c84b8091b2f01fa493d97a~mv2.jpeg/v1/fill/w_1193,h_796,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_cea61e08f3c84b8091b2f01fa493d97a~mv2.jpeg" },
  { title: "Barbie Botox", price: "GEL 600.00", img: "https://static.wixstatic.com/media/ba4b34_8a2e6eccc83749639d4f9a76e7c059eb~mv2.png/v1/fill/w_980,h_551,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/ba4b34_8a2e6eccc83749639d4f9a76e7c059eb~mv2.png" },
  { title: "Face Thread Lifting", price: "GEL 1,450.00", img: "https://static.wixstatic.com/media/f70cf936cb9c483cb9da3cd297a712ad.jpg/v1/fill/w_980,h_551,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/f70cf936cb9c483cb9da3cd297a712ad.jpg" }
];

export default function App() {

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        } else {
          entry.target.classList.remove('reveal-active');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-stone-800">

      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(60px);
          transition: all 1s cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        .reveal-active {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* --- 📱 TOP NAV --- */}
      <nav className="bg-stone-950 text-white py-5 px-6 flex justify-between items-center sticky top-0 z-[100] border-b border-stone-800/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold tracking-tighter text-[#E44D5C]">V</span>
          <span className="text-xl font-serif italic tracking-tighter text-stone-200">Viva Academy</span>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
          <a href="https://wa.me/995557080060" target="_blank" className="hover:text-[#E44D5C] transition-colors">WhatsApp</a>
          <a href="mailto:vivacaag@gmail.com" className="hover:text-[#E44D5C] transition-colors">Email Us</a>
        </div>
      </nav>

      {/* --- ✨ HERO --- */}
      <section className="relative h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-stone-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1920"
            className="w-full h-full object-cover opacity-30 grayscale"
            alt="Clinic"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-stone-950/20 to-[#FDFBF7]"></div>
        </div>

        <div className="relative z-10 max-w-5xl reveal">
          <h1 className="text-white text-6xl md:text-9xl font-serif mb-8 italic tracking-tight font-light leading-tight">
            Welcome to <br /> <span className="not-italic text-[#E44D5C] font-semibold drop-shadow-xl">Viva Academy</span>
          </h1>

          {/* გასწორებული ღილაკი */}
          <button
            className="mt-14 bg-[#E44D5C] text-white px-14 py-4.5 uppercase text-[11px] font-black tracking-[0.5em] hover:bg-white hover:text-[#E44D5C] transition-all duration-500 shadow-2xl"
            style={{ display: 'inline-block', minWidth: '250px' }}
          >
            Explore Courses
          </button>
        </div>
      </section>

      {/* --- 🧴 TREATMENTS --- */}
      <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif text-center mb-20 italic reveal">Professional Treatments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div key={i} className="reveal group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-stone-100">
              <div className="h-80 overflow-hidden">
                <img src={s.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" alt={s.title} />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3">{s.title}</h3>
                <p className="text-[#E44D5C] text-[10px] font-black tracking-widest bg-rose-50 inline-block px-4 py-1.5 rounded-full">{s.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 📝 CONTACT SECTION --- */}
      <section className="bg-stone-950 text-white overflow-hidden border-t border-stone-900 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-32 flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl font-serif mb-12 italic text-[#E44D5C]">Contact</h2>
            <form className="space-y-6 max-w-md">
              <input type="text" placeholder="Name *" className="w-full bg-stone-900/30 border border-stone-800/60 p-4 text-sm outline-none focus:border-[#E44D5C]/50 transition-all rounded-sm" />
              <input type="email" placeholder="Email *" className="w-full bg-stone-900/30 border border-stone-800/60 p-4 text-sm outline-none focus:border-[#E44D5C]/50 transition-all rounded-sm" />
              <textarea placeholder="Message" className="w-full bg-stone-900/30 border border-stone-800/60 p-4 text-sm h-36 resize-none outline-none focus:border-[#E44D5C]/50 transition-all rounded-sm"></textarea>
              <button className="bg-white text-black w-full py-4 text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#E44D5C] hover:text-white transition-all duration-500">Submit</button>
            </form>
          </div>
          <div className="h-[500px] lg:h-auto border-l border-stone-900/50">
            <img
              src="https://static.wixstatic.com/media/11062b_890901542a134c538db56676ac549710~mv2.jpg/v1/fill/w_490,h_735,q_85,enc_avif,quality_auto/11062b_890901542a134c538db56676ac549710~mv2.jpg"
              className="w-full h-full object-cover grayscale-[15%]"
              alt="Portrait"
            />
          </div>
        </div>
      </section>

      {/* --- 🦶 FOOTER --- */}
      <footer className="bg-stone-950 text-stone-500 py-20 px-6 text-center border-t border-stone-900">
        <div className="max-w-4xl mx-auto space-y-6 reveal">
          <div className="text-3xl font-bold text-[#E44D5C]">V</div>
          <p className="text-white text-[10px] uppercase tracking-[0.5em]">Embark on a journey to excellence.</p>
          <div className="flex justify-center gap-10 text-[9px] font-bold uppercase tracking-widest text-[#E44D5C]">
            <a href="https://wa.me/995557080060" target="_blank" className="hover:text-white transition-colors">WhatsApp</a>
            <a href="mailto:vivacaag@gmail.com" className="hover:text-white transition-colors">vivacaag@gmail.com</a>
          </div>
          <p className="pt-10 opacity-20 text-[8px] tracking-[0.5em]">© 2026 VIVA ACADEMY GROUP</p>
        </div>
      </footer>
    </div>
  );
}