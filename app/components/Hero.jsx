export default function Hero() {
    return(
    
        <section className=" max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-4xl font-bold leading-tight mb-6">Desarrollo web moderno para empresas que crecen</h2>
                <p className="text-slate-600 mb-8">Diseño y desarrollo de aplicaciones web rápidas, seguras y escalables. Pensadas para negocios reales.</p>
                <div className="flex gap-4">
                <a href="#contacto" className="px-6 py-3 rounded-lg bg-slate-900 text-white text-sm font-medium shadow-md hover:bg-slate-600 hover:shadow-lg transition ">Contáctame</a>
                <a href="#servicios" className="px-6 py-3 rounded-lg border border-slate-300 text-sm font-medium shadow-sm hover:bg-slate-300 hover:shadow-md transition">Ver servicios</a>
                </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-10">
                <p className="text-2xl text-slate-500 mb-2">Stack principal</p>
                <ul className="space-y-2 text-sm">
                    <li>⚡ React + Tailwind</li>
                    <li>🔐 APIs REST & Auth</li>
                    <li>☁️ Deploy en la nube</li>
                    <li>📈 Optimización SEO</li>
                    <li>🔧 Mantenimiento y soporte</li>
                    <li>🧰 TypeScript</li>
                </ul>
            </div>
        </section>
    )
}