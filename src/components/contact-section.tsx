"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function ContactSection() {
    return (
        <section className="relative isolate overflow-hidden bg-gray-900 py-16 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
                    <div className="max-w-xl lg:max-w-lg">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Visitanos en nuestro local</h2>
                        <p className="mt-4 text-lg leading-8 text-gray-300">
                            Estamos ubicados en una zona accesible para brindarte la mejor atención. Vení a conocer nuestros productos y recibí asesoramiento personalizado.
                        </p>
                        <div className="mt-6 flex max-w-md gap-x-4">
                            <Link href="/contacto">
                                <Button variant="default" className="bg-white text-gray-900 hover:bg-gray-100">
                                    Ver Ubicación y Horarios
                                </Button>
                            </Link>
                        </div>
                    </div>
                    <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:pt-2">
                        <div className="flex flex-col items-start">
                            <div className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                                <MapPin className="h-6 w-6 text-white" aria-hidden="true" />
                            </div>
                            <dt className="mt-4 font-semibold text-white">Dirección</dt>
                            <dd className="mt-2 leading-7 text-gray-400">Av. Ejemplo 1234<br />CABA, Argentina</dd>
                        </div>
                        <div className="flex flex-col items-start">
                            <div className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                                <Phone className="h-6 w-6 text-white" aria-hidden="true" />
                            </div>
                            <dt className="mt-4 font-semibold text-white">Teléfono</dt>
                            <dd className="mt-2 leading-7 text-gray-400">+54 11 1234-5678</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}
