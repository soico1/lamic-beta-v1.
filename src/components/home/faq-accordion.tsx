export function FAQAccordion() {
    const faqs = [
        {
            question: "¿Realizan envíos a todo el país?",
            answer: "Sí, realizamos envíos a todo el país a través de correo privado y expresos. El costo depende del tamaño del producto y la ubicación.",
        },
        {
            question: "¿Aceptan obras sociales?",
            answer: "Trabajamos con facturación para reintegro en la mayoría de las obras sociales y prepagas. Consultanos por tu caso específico.",
        },
        {
            question: "¿Tienen garantía los productos?",
            answer: "Todos nuestros productos cuentan con garantía de fábrica por defectos de fabricación. El tiempo varía según el producto.",
        },
        {
            question: "¿Cómo alquilar una cama ortopédica?",
            answer: "Solo necesitás DNI y un servicio a tu nombre. El alquiler es mensual y se abona al recibir el equipamiento.",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <h2 className="text-3xl font-bold text-[#1D2534] text-center mb-12">Preguntas Frecuentes</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <details
                            key={index}
                            className="group border border-gray-200 rounded-xl bg-gray-50 overflow-hidden [&_summary::-webkit-details-marker]:hidden"
                        >
                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-gray-900 list-none">
                                <h3 className="font-semibold text-lg">{faq.question}</h3>
                                <span className="relative size-5 shrink-0">
                                    <svg
                                        className="size-5 shrink-0 transition duration-300 group-open:-rotate-180"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                            </summary>
                            <div className="px-6 pb-6 pt-0">
                                <p className="text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
