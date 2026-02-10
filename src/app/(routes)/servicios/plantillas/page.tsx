"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Footprints, CalendarCheck, FileSearch } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

export default function PlantillasPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative bg-[#0056B3] text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center rounded-full bg-blue-400/20 px-3 py-1 text-sm font-medium text-blue-100 ring-1 ring-inset ring-blue-400/30">
                                Tecnología Computarizada
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                                Plantillas Ortopédicas a Medida con Estudio de Marcha
                            </h1>
                            <p className="text-lg text-blue-100 max-w-xl">
                                Mejorá tu postura y aliviá dolores con nuestras plantillas personalizadas. Realizamos un análisis biomecánico detallado para diseñar la solución perfecta para vos.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <Link href="/contacto">
                                    <Button size="lg" className="bg-[#25D366] hover:bg-[#1db954] text-white border-none rounded-full">
                                        Reservar Turno
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                                <Button variant="outline" size="lg" className="rounded-full text-white border-white hover:bg-white/10">
                                    Más Información
                                </Button>
                            </div>
                        </div>
                        <div className="relative hidden lg:block">
                            {/* Abstract visual representation */}
                            <div className="relative mx-auto w-full max-w-md aspect-[4/3] bg-gradient-to-tr from-blue-600 to-blue-400 rounded-2xl shadow-2xl skew-y-3 overflow-hidden border border-white/10">
                                <Image
                                    src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=800"
                                    alt="Estudio de Marcha"
                                    fill
                                    className="object-cover opacity-80 mix-blend-overlay"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Footprints className="h-32 w-32 text-white/30" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Steps Section */}
            <div className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-[#1D2534]">¿Cómo es el proceso?</h2>
                        <p className="mt-4 text-gray-600">En 3 simples pasos mejoramos tu pisada.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Step 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative">
                            <div className="w-16 h-16 bg-blue-100 text-[#0056B3] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">1</div>
                            <h3 className="text-xl font-bold text-[#1D2534] mb-3">Estudio de Marcha</h3>
                            <p className="text-gray-600 text-sm">
                                Analizamos tu pisada estática y dinámica con software de última generación para detectar anomalías.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative">
                            <div className="w-16 h-16 bg-blue-100 text-[#0056B3] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">2</div>
                            <h3 className="text-xl font-bold text-[#1D2534] mb-3">Diseño y Fabricación</h3>
                            <p className="text-gray-600 text-sm">
                                Con los datos obtenidos, fabricamos tus plantillas utilizando materiales de alta calidad y tecnología CAD/CAM.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative">
                            <div className="w-16 h-16 bg-blue-100 text-[#0056B3] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">3</div>
                            <h3 className="text-xl font-bold text-[#1D2534] mb-3">Entrega y Control</h3>
                            <p className="text-gray-600 text-sm">
                                Te entregamos las plantillas, las probamos en tu calzado y realizamos un seguimiento de tu adaptación.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Types of Insoles */}
            <div className="py-24">
                <div className="container mx-auto px-4">
                    <SectionHeading title="Tipos de Plantillas" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                        {[
                            { title: "Plantillas Deportivas", desc: "Absorción de impacto y retorno de energía. Ideales para running y deportes de alto rendimiento." },
                            { title: "Plantillas de Descanso", desc: "Confort para pies cansados. Distribuyen la presión y alivian el dolor por estar mucho tiempo de pie." },
                            { title: "Plantillas Correctivas", desc: "Para pie plano, cavo, fascitis plantar y otras patologías. Corrigen la alineación biomecánica." }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col gap-4 p-6 rounded-xl border border-gray-200 hover:border-[#0056B3] transition-colors group">
                                <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-[#0056B3] transition-colors">
                                    <CheckCircle2 className="h-6 w-6 text-[#0056B3] group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-[#1D2534]">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Bottom */}
            <div className="bg-[#1D2534] text-white py-16 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">Empezá a caminar mejor hoy</h2>
                    <Link href="/contacto">
                        <Button size="lg" className="rounded-full bg-white text-[#1D2534] hover:bg-gray-100">
                            Solicitar Turno Ahora
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
