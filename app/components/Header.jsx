export default function Header() {

    let buttonStyles = "hover:text-slate-900  rounded-lg border shadow-lg p-4 hover:shadow-xl hover:-translate-y-0.5 transition hover:bg-gray-300 font-bold";

    return(
    
    

    <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-4xl font-semibold">DevJose</h1>
        <nav className="space-x-6 text-sm font-medium">
        <a href="#servicios" className={buttonStyles}>Servicios</a>
        <a href="#proceso" className={buttonStyles}>Proceso</a>
        <a href="#contacto" className={buttonStyles}>Contacto</a>
        </nav>
    </header>

    )
}