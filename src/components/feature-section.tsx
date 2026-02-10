"use client";

import { motion } from "framer-motion";
import { Armchair, Footprints, CalendarDays, ArrowRight } from "lucide-react";
import Link from "next/link";

const features = [
    {
        name: "Movilidad",
        description: "Amplia gama de sillas de ruedas, andadores y bastones diseñados para tu comodidad y seguridad.",
        href: "/movilidad",
        icon: Armchair,
        color: "bg-blue-500",
    },
    {
        name: "Plantillas a Medida",
        description: "Tecnología avanzada para el cuidado de tus pies. Evaluaciones personalizadas y fabricación propia.",
        href: "/servicios/plantillas",
        icon: Footprints,
        color: "bg-green-500",
    },
    {
        name: "Alquileres",
        description: "Soluciones temporales flexibles. Alquiler de camas ortopédicas, sillas de ruedas y más.",
        href: "/alquileres",
        icon: CalendarDays,
        color: "bg-purple-500",
    },
];

export function FeatureSection() {
    return (
        <section className="py-24 sm:py-32 bg-secondary/30">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Nuestros Servicios Principales</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Ofrecemos productos de la más alta calidad y un servicio personalizado para asegurar tu bienestar.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.name}
                                className="flex flex-col"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                            >
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${feature.color} text-white`}>
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{feature.description}</p>
                                    <p className="mt-6">
                                        <Link href={feature.href} className="text-sm font-semibold leading-6 text-primary hover:text-primary/80 flex items-center gap-1 group">
                                            Más información <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    </p>
                                </dd>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
