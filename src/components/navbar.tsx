"use client";

import * as React from "react";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { mockCategories } from "@/lib/mock-data";

const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Productos", href: "#", isMegaMenu: true },
    { name: "Alquileres", href: "/alquileres" },
    { name: "Plantillas", href: "/servicios/plantillas" },
    { name: "Contacto", href: "/contacto" },
];

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <nav className="container flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Global">
                {/* Logo */}
                <div className="flex lg:flex-1">
                    <Link href="/" className="-m-1.5 p-1.5 font-bold text-2xl text-[#0056B3] tracking-tight">
                        LAMIC
                        <span className="text-[#1D2534] font-normal text-lg ml-2">Ortopedia</span>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[#1D2534]"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Open main menu</span>
                        <Menu className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex lg:gap-x-12 h-full items-center">
                    {navigation.map((item) => (
                        <div
                            key={item.name}
                            className="relative h-full flex items-center"
                            onMouseEnter={() => item.isMegaMenu && setHoveredLink(item.name)}
                            onMouseLeave={() => item.isMegaMenu && setHoveredLink(null)}
                        >
                            <Link
                                href={item.href}
                                className="flex items-center text-sm font-semibold leading-6 text-[#1D2534] hover:text-[#0056B3] transition-colors"
                            >
                                {item.name}
                                {item.isMegaMenu && <ChevronDown className="ml-1 h-4 w-4" />}
                            </Link>

                            {/* Mega Menu Dropdown */}
                            {item.isMegaMenu && hoveredLink === item.name && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute left-1/2 top-full w-[600px] -translate-x-1/2 bg-white shadow-xl ring-1 ring-gray-900/5 rounded-2xl p-6 mt-1"
                                >
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                        {mockCategories.map((category) => (
                                            <div key={category.name} className="group relative flex gap-x-6 rounded-lg p-4 hover:bg-gray-50">
                                                <div className="mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                                                    <img src={category.image} alt={category.name} className="h-10 w-10 object-cover rounded-md" />
                                                </div>
                                                <div>
                                                    <Link href={category.href} className="font-semibold text-gray-900">
                                                        {category.name}
                                                        <span className="absolute inset-0" />
                                                    </Link>
                                                    <p className="mt-1 text-gray-600 text-sm">{category.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-gray-50 -mx-6 -mb-6 mt-6 px-6 py-4 flex justify-between items-center rounded-b-2xl">
                                        <Link href="/productos" className="text-sm font-semibold leading-6 text-[#0056B3]">
                                            Ver todos los productos <span aria-hidden="true">&rarr;</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Icons */}
                <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-4 items-center">
                    <Button variant="ghost" size="icon" className="text-[#1D2534]">
                        <Search className="h-5 w-5" />
                    </Button>
                    <Button variant="default" size="sm" className="bg-[#0056B3] text-white hover:bg-[#004494]">
                        <Phone className="mr-2 h-4 w-4" />
                        Llamar
                    </Button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 20 }}
                            className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm lg:hidden shadow-2xl"
                        >
                            <div className="flex items-center justify-between">
                                <Link href="/" className="-m-1.5 p-1.5 font-bold text-xl text-[#0056B3]">
                                    LAMIC
                                </Link>
                                <button
                                    type="button"
                                    className="-m-2.5 rounded-md p-2.5 text-gray-700"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span className="sr-only">Close menu</span>
                                    <X className="h-6 w-6" aria-hidden="true" />
                                </button>
                            </div>
                            <div className="mt-6 flow-root">
                                <div className="-my-6 divide-y divide-gray-500/10">
                                    <div className="space-y-2 py-6">
                                        {navigation.map((item) => (
                                            <div key={item.name}>
                                                <Link
                                                    href={item.href}
                                                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-[#1D2534] hover:bg-gray-50"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                                {/* Mobile Submenu for Products */}
                                                {item.isMegaMenu && (
                                                    <div className="pl-6 space-y-2 mt-2 border-l-2 border-gray-100 ml-3">
                                                        {mockCategories.map((cat) => (
                                                            <Link
                                                                key={cat.name}
                                                                href={cat.href}
                                                                className="block rounded-lg py-2 text-sm font-medium text-gray-600 hover:text-[#0056B3]"
                                                                onClick={() => setMobileMenuOpen(false)}
                                                            >
                                                                {cat.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="py-6">
                                        <Button className="w-full justify-center">
                                            <Phone className="mr-2 h-4 w-4" />
                                            Llamar Ahora
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
