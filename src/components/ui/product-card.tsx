"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/mock-data";
import { Badge } from "lucide-react"; // Using lucide icon as placeholder or we can create a UI Badge

// Minimal Badge Component
function ProductBadge({ children, variant = "default" }: { children: React.ReactNode, variant?: "default" | "new" | "sale" }) {
    const colors = {
        default: "bg-[#0056B3]",
        new: "bg-[#25D366]",
        sale: "bg-red-500",
    };
    const colorClass = variant === "new" ? colors.new : variant === "sale" ? colors.sale : colors.default;

    return (
        <span className={`${colorClass} absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm`}>
            {children}
        </span>
    )
}

interface ProductCardProps {
    product: Product;
    className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
    return (
        <motion.div
            className={`group relative flex flex-col overflow-hidden rounded-xl bg-white border border-gray-100 shadow-sm transition-all hover:shadow-lg ${className}`}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
        >
            {/* Image Container */}
            <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
                {product.badge && (
                    <ProductBadge variant={product.badge === "Nuevo" ? "new" : "default"}>
                        {product.badge}
                    </ProductBadge>
                )}

                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-medium text-gray-500 mb-1">{product.category}</p>
                <h3 className="text-lg font-bold text-[#1D2534] line-clamp-2 min-h-[3.5rem]">
                    <Link href={`/productos/${product.id}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.name}
                    </Link>
                </h3>

                {/* Specs - Preview */}
                <div className="mt-2 flex flex-wrap gap-1">
                    {product.specs.slice(0, 2).map((spec, i) => (
                        <span key={i} className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                            {spec}
                        </span>
                    ))}
                </div>

                <div className="mt-4 flex items-end justify-between gap-4">
                    <div className="flex flex-col">
                        <span className="text-sm text-gray-400">Precio</span>
                        <span className="text-xl font-bold text-[#0056B3]">
                            ${product.price.toLocaleString('es-AR')}
                        </span>
                    </div>

                    <Button size="sm" variant="outline" className="z-20 relative rounded-full">
                        Consultar
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}
