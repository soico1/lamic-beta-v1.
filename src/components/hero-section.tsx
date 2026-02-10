"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
    return (
        <section className="relative bg-[#F8F9FA] overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content - Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#1D2534] leading-tight">
                            Recuperá tu <span className="text-[#0056B3]">Movilidad</span> y Disfrutá la Vida
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-[#5D5C65] max-w-lg">
                            En Lamic te ofrecemos el mejor equipamiento ortopédico con asesoramiento profesional. Envíos a todo el país y atención personalizada.
                        </p>
                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Link href="/movilidad">
                                <Button size="lg" className="rounded-full px-8 bg-[#0056B3] hover:bg-[#004494] shadow-lg shadow-blue-500/30">
                                    Ver Catálogo
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                            <Link href="/alquileres">
                                <Button variant="outline" size="lg" className="rounded-full px-8 border-[#0056B3] text-[#0056B3] hover:bg-blue-50">
                                    Alquilar Equipo
                                </Button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image Content - Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-2xl skew-y-1">
                            <Image
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200"
                                alt="Equipamiento Ortopédico"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#25D366] rounded-full blur-2xl opacity-20" />
                            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#0056B3] rounded-full blur-3xl opacity-20" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
