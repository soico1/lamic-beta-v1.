import Link from "next/link";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto px-6 py-12 lg:px-8">
                <div className="xl:grid xl:grid-cols-4 xl:gap-8">
                    {/* Column 1: Brand & Bio */}
                    <div className="space-y-8">
                        <Link href="/" className="text-2xl font-bold text-[#0056B3]">
                            LAMIC
                        </Link>
                        <p className="text-sm leading-6 text-gray-600">
                            Especialistas en ortopedia y movilidad. Brindamos soluciones integrales para mejorar tu calidad de vida con productos de primera calidad y atención personalizada.
                        </p>
                        <div className="flex space-x-6">
                            <Link href="#" className="text-gray-400 hover:text-[#0056B3]">
                                <span className="sr-only">Facebook</span>
                                <Facebook className="h-6 w-6" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-[#0056B3]">
                                <span className="sr-only">Instagram</span>
                                <Instagram className="h-6 w-6" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Productos */}
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-[#1D2534]">Productos</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link href="/movilidad" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Sillas de Ruedas</Link></li>
                                    <li><Link href="/movilidad" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Andadores</Link></li>
                                    <li><Link href="/movilidad" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Camas Ortopédicas</Link></li>
                                    <li><Link href="/ortopedia" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Férulas y Botas</Link></li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-[#1D2534]">Servicios</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link href="/alquileres" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Alquileres</Link></li>
                                    <li><Link href="/servicios/plantillas" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Plantillas a Medida</Link></li>
                                    <li><Link href="/servicios/plantillas" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Estudio de Marcha</Link></li>
                                    <li><Link href="/contacto" className="text-sm leading-6 text-gray-600 hover:text-[#0056B3]">Asesoramiento</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: Contact & Schema Visual */}
                    <div className="mt-10 xl:mt-0">
                        <h3 className="text-sm font-semibold leading-6 text-[#1D2534]">Contacto y Ubicación</h3>
                        <ul role="list" className="mt-6 space-y-4 text-sm leading-6 text-gray-600">
                            <li className="flex items-start gap-2">
                                <MapPin className="h-5 w-5 text-[#0056B3] shrink-0" />
                                <span>Av. Ejemplo 1234, CABA<br />Buenos Aires, Argentina</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-5 w-5 text-[#0056B3] shrink-0" />
                                <span>+54 11 1234-5678</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-5 w-5 text-[#0056B3] shrink-0" />
                                <span>info@lamic.com.ar</span>
                            </li>
                        </ul>

                        {/* Schema Visual Placeholder */}
                        <div className="mt-6 border-t pt-4">
                            <p className="text-xs text-gray-400">Medical Business Schema Enabled</p>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-500">&copy; 2024 Ortopedia Lamic. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
