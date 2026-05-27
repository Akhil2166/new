export default function Footer() {
  return (
    <footer className="bg-text-primary text-white/50 px-5 md:px-8 lg:px-16 py-8 md:py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-lg md:text-xl font-heading font-bold text-white">
            Den<span className="text-accent">🦷</span>tiq
          </h3>
          <p className="text-xs md:text-sm text-white/30 mt-0.5">Intelligent Dentistry. Elevated.</p>
        </div>
        <div className="flex gap-6 text-xs uppercase tracking-wider">
          <a href="/" className="hover:text-white transition-colors">Home</a>
          <a href="/services" className="hover:text-white transition-colors">Services</a>
          <a href="/team" className="hover:text-white transition-colors">Team</a>
          <a href="/contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] md:text-xs text-white/20">
        <p>&copy; 2026 DENTIQ. All rights reserved.</p>
        <p>Credits: 3D Tooth model by rakibjuhzdxfv (CC-BY-4.0)</p>
      </div>
    </footer>
  );
}
