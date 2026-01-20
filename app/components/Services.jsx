export default function Services() {
    return(
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                <h3 className="text-2xl font-semibold mb-12" id="servicios">Servicios</h3>
                <div className="grid md:grid-cols-3 gap-10">
                <div className="p-6 rounded-xl border bg-white shadow-sm hover:shadow-md transition">
                <h4 className="font-medium mb-2">Landing Pages</h4>
                <p className="text-sm text-slate-600">Páginas rápidas y optimizadas para conversión.</p>
            </div>
        <div className="p-6 rounded-xl border bg-white shadow-sm hover:shadow-md transition">
            <h4 className="font-medium mb-2">Aplicaciones Web</h4>
            <p className="text-sm text-slate-600">Sistemas escalables con frontend moderno.</p>
        </div>
        <div className="p-6 rounded-xl border bg-white shadow-sm hover:shadow-md transition">
            <h4 className="font-medium mb-2">APIs & Backend</h4>
            <p className="text-sm text-slate-600">Arquitectura limpia y segura.</p>
            </div>
            </div>
            </div>
        </section>
    )
}