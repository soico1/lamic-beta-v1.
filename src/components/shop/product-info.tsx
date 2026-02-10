"use client";

import { Button } from "@/components/ui/button";
import { getWhatsAppLink, formatCurrency } from "@/lib/whatsapp-utils";
import { MessageCircle, Truck, ShieldCheck, CreditCard } from "lucide-react";

interface ProductInfoProps {
    product: {
        id: string;
        name: string;
        price: number;
        description: string;
        specs: string[];
        badge?: string;
    };
    currentUrl: string;
}

export function ProductInfo({ product, currentUrl }: ProductInfoProps) {
    const whatsappLink = getWhatsAppLink(product.name, currentUrl);

    return (
        <div className="flex flex-col gap-6">
            <div>
                {product.badge && (
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-[#0056B3] ring-1 ring-inset ring-blue-700/10 mb-3">
                        {product.badge}
                    </span>
                )}
                <h1 className="text-3xl font-bold tracking-tight text-[#1D2534] sm:text-4xl">
                    {product.name}
                </h1>
                <div className="mt-4 flex items-end gap-4">
                    <p className="text-3xl font-bold tracking-tight text-[#0056B3]">
                        {formatCurrency(product.price)}
                    </p>
                    <span className="mb-1 text-sm text-gray-500">Precio Final</span>
                </div>
            </div>

            <div className="prose prose-sm text-gray-500">
                <p>{product.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Button
                    onClick={() => window.open(whatsappLink, '_blank')}
                    className="w-full h-12 text-base bg-[#25D366] hover:bg-[#1db954] gap-2 shadow-lg shadow-green-500/20"
                >
                    <MessageCircle className="h-5 w-5" />
                    Consultar por WhatsApp
                </Button>
                <Button variant="outline" className="w-full h-12 text-base gap-2">
                    Ver Medios de Pago
                </Button>
            </div>

            {/* Value Props */}
            <div className="flex flex-row gap-6 border-y border-gray-100 py-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-[#0056B3]" />
                    <span className="hidden sm:inline">Envíos a todo el país</span>
                    <span className="sm:hidden">Envíos</span>
                </div>
                <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-[#0056B3]" />
                    <span className="hidden sm:inline">Garantía Asegurada</span>
                    <span className="sm:hidden">Garantía</span>
                </div>
                <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#0056B3]" />
                    <span className="hidden sm:inline">Todos los medios de pago</span>
                    <span className="sm:hidden">Pagos</span>
                </div>
            </div>

            {/* Specs Table */}
            <div>
                <h3 className="text-sm font-medium text-gray-900 mb-4">Especificaciones Técnicas</h3>
                <div className="border rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <tbody className="bg-white divide-y divide-gray-200">
                            {product.specs.map((spec, index) => (
                                <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                    <td className="px-4 py-3 text-sm text-gray-900 font-medium">Característica {index + 1}</td>
                                    <td className="px-4 py-3 text-sm text-gray-500">{spec}</td>
                                </tr>
                            ))}
                            {/* Mocking extra details based on available fields if specs are short */}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
