"use client";

import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
    return (
        <div>
            <div className="md:flex md:items-center md:justify-between mb-8">
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                        Nuevo Producto
                    </h2>
                </div>
            </div>
            <ProductForm />
        </div>
    );
}
