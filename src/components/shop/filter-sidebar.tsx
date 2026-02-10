"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

const filters = [
    {
        id: "type",
        name: "Tipo",
        options: [
            { value: "Motorizada", label: "Motorizada" },
            { value: "Manual", label: "Manual" },
        ],
    },
    {
        id: "material",
        name: "Material",
        options: [
            { value: "Aluminio", label: "Aluminio" },
            { value: "Acero", label: "Acero" },
        ],
    },
    {
        id: "width",
        name: "Ancho de Asiento",
        options: [
            { value: "41cm", label: "41 cm" },
            { value: "43cm", label: "43 cm" },
            { value: "46cm", label: "46 cm" },
        ],
    },
];

export function FilterSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const createQueryString = (name: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        // Toggle logic: if value exists, remove it. If not, set it.
        // Simplifying for single select per category for this iteration as per usual e-comm patterns
        if (params.get(name) === value) {
            params.delete(name);
        } else {
            params.set(name, value);
        }

        return params.toString();
    };

    const isSelected = (id: string, value: string) => {
        return searchParams.get(id) === value;
    }

    return (
        <div className="hidden lg:block space-y-8 divide-y divide-gray-200">
            {filters.map((section) => (
                <div key={section.name} className="pt-6 first:pt-0">
                    <h3 className="text-sm font-medium text-gray-900">{section.name}</h3>
                    <div className="mt-4 space-y-2">
                        {section.options.map((option) => (
                            <div key={option.value} className="flex items-center">
                                <button
                                    onClick={() => router.push(`?${createQueryString(section.id, option.value)}`, { scroll: false })}
                                    className={`text-sm ${isSelected(section.id, option.value) ? "font-bold text-[#0056B3]" : "text-gray-600 hover:text-gray-900"}`}
                                >
                                    {option.label}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            <div className="pt-6">
                <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => router.push(window.location.pathname)} // Clear filters
                >
                    Limpiar Filtros
                </Button>
            </div>
        </div>
    );
}
