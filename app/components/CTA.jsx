import { FaWhatsapp,FaLinkedin,FaGithub} from "react-icons/fa";

export default function CTA() {




    const StyleButton = "flex gap-2 px-8 py-4 bg-white text-slate-900 rounded-lg text-sm font-medium shadow-md hover:shadow-xl hover:-translate-y-0.5 transition"

    const redesSociales = [
        { id : 1,nombre: 'Linkedin', url: 'https://www.linkedin.com/in/jose-vargas-380012360/', icon: <FaLinkedin size={20}/> },
        { id : 2,nombre: 'Github', url: 'https://github.com/joselito612', icon: <FaGithub size={20} /> },
        { id : 3,nombre: 'WhatsApp', url: 'https://wa.me/tu-numero', icon: <FaWhatsapp size={20} /> },

    ];

    return(

    <section className="min-h-screen flex bg-gradient-to-br from-slate-900 to-slate-800 text-white py-40">

        <div className="max-w-7xl mx-auto px-6 text-center">
            <h3 className="text-3xl font-semibold mb-4">¿Listo para escalar tu proyecto?</h3>
            <p className="text-slate-300 mb-8">Construyamos algo sólido y profesional.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                {redesSociales.map((red) => (
                    <a key={red.id} href={red.url} className={StyleButton}>
                        {red.icon} {red.nombre}
                    </a>
                ))}
            </div>
        </div>
    </section>
    )
}
