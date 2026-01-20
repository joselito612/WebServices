export default function Process() {

    const pStyle = "mt-2 text-slate-600";

    const processSteps = [
        {id : 1, number: '01', description: 'Análisis del negocio',img: 'Flechita.png' },
        {id : 2, number: '02', description: 'Diseño UX/UI' , img: 'Flechita.png'},
        {id : 3, number: '03', description: 'Desarrollo' , img: 'Flechita.png'},
        {id : 4, number: '04', description: 'Deploy y soporte', img: 'Flechita.png'},
    ];

    return(
        <section className="py-24" id="proceso">
            <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-2xl font-semibold mb-12">Proceso de trabajo</h3>
            <div className="grid md:grid-cols-4 gap-8 text-sm">
               {processSteps.map(step => (
                    <div
                        key={step.id}
                        className="relative flex flex-col items-center text-center"
                    >
                        {step.id !== processSteps.length && (
                        <img
                            src={step.img}
                            alt="Flechita"
                            className="absolute top-1/2 -right-14 -translate-y-1/2 w-12 h-12"
                        />
                        )}

                        <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl mb-4">
                        {step.number}
                        </div>

                        <p className="mt-2 text-slate-600">{step.description}</p>
                    </div>
                    ))}
                </div>
            </div>
        </section>
    )
}


  
 