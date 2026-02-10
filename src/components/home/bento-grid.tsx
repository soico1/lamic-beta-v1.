"use client";

import Image from "next/image";
import Link from "next/link";
import { mockCategories } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function BentoGrid() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl font-bold text-[#1D2534] mb-12 text-center">Categorías Destacadas</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px]">
                    {/* Main Large Item - Movilidad */}
                    <motion.div
                        whileHover={{ scale: 0.98 }}
                        className="md:col-span-2 relative group overflow-hidden rounded-2xl cursor-pointer"
                    >
                        <Link href={mockCategories[0].href} className="block w-full h-full">
                            <Image
                                src={mockCategories[0].image}
                                alt={mockCategories[0].name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-6 flex flex-col justify-end">
                                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                                    {mockCategories[0].name}
                                    <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h3>
                                <p className="text-gray-200 mt-2">{mockCategories[0].description}</p>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Secondary Items */}
                    {mockCategories.slice(1).map((category, index) => (
                        <motion.div
                            key={category.id}
                            whileHover={{ scale: 0.98 }}
                            className={`relative group overflow-hidden rounded-2xl cursor-pointer ${index === 2 ? 'md:col-span-3' : ''}`}
                        >
                            <Link href={category.href} className="block w-full h-full">
                                <Image
                                    src={category.image}
                                    alt={category.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 flex flex-col justify-end">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                        {category.name}
                                        <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>
                                    {index === 2 && <p className="text-gray-200 mt-2">{category.description}</p>}
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
