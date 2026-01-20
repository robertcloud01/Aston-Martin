export default function ContactSection() {
    return (
        <section className="bg-piano-black py-32 border-t border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-4 text-center relative z-10">
                <span className="block text-matte-gold text-xs uppercase tracking-[0.3em] mb-6">Exclusivity</span>
                <h2 className="font-serif text-5xl md:text-7xl text-pearl-white mb-12">
                    Request a Private <br className="hidden md:block" /> Consultation
                </h2>

                <form className="max-w-xl mx-auto flex flex-col gap-12">
                    <div className="group relative">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-transparent border-b border-titanium-grey/30 py-4 text-xl text-pearl-white placeholder:text-titanium-grey/30 focus:outline-none focus:border-matte-gold transition-colors duration-500 text-center"
                        />
                    </div>
                    <div className="group relative">
                        <button className="px-12 py-4 bg-pearl-white text-piano-black text-xs uppercase tracking-[0.2em] hover:bg-matte-gold transition-colors duration-500">
                            Inquire
                        </button>
                    </div>
                </form>


                <div className="mt-32 flex flex-col md:flex-row justify-between items-center text-titanium-grey opacity-50 text-xs tracking-widest gap-8">
                    <span>© 2026 Aston Martin Lagonda</span>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-pearl-white">Privacy</a>
                        <a href="#" className="hover:text-pearl-white">Legal</a>
                        <a href="#" className="hover:text-pearl-white">Careers</a>
                    </div>
                </div>
            </div>

            {/* Ambient Light */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-gradient-to-t from-aston-green/20 to-transparent pointer-events-none opacity-30" />
        </section>
    );
}
