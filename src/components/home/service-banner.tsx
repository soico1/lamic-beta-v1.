"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function ServiceBanner() {
    return (
        <section className="relative bg-[#0056B3] py-16 md:py-24 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                    <div className="text-white">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Plantillas Ortopédicas con Tecnología 3D</h2>
                        <p className="text-blue-100 text-lg mb-8 max-w-md">
                            Realizamos estudios computarizados de la marcha para diseñar plantillas personalizadas que mejoran tu postura y confort.
                        </p>
                        <Link href="/servicios/plantillas">
                            <Button size="lg" className="bg-white text-[#0056B3] hover:bg-gray-100">
                                Reservar Turno
                            </Button>
                        </Link>
                    </div>

                    <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden shadow-2xl skew-x-3 border-4 border-white/10">
                        <Image
                            src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=800"
                            alt="Estudio de plantillas"
                            fill
                            className="object-cover"
                        />
                    </div>

                </div>
            </div>

            {/* Background patterns */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        </section>
    );
}
