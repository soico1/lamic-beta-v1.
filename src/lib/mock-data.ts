export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    category: string; // "movilidad", "ortopedia", "alquileres"
    image: string;
    images?: string[]; // Gallery
    badge?: "Envío Gratis" | "Nuevo" | "Oferta";
    specs: string[];
    // Filter attributes
    type?: "Motorizada" | "Manual";
    material?: "Aluminio" | "Acero";
    width?: "41cm" | "43cm" | "46cm";
}

export interface Category {
    id: string;
    name: string;
    image: string;
    href: string;
    description?: string;
    slug: string;
}

export const mockProducts: Product[] = [
    {
        id: "1",
        slug: "silla-ruedas-motorizada",
        name: "Silla de Ruedas Motorizada",
        description: "Silla de ruedas motorizada con estructura de aluminio, ideal para interiores y exteriores. Cuenta con batería de larga duración y comando joystick adaptable.",
        price: 1500000,
        category: "movilidad",
        image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
        images: [
            "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1585255318859-f5c15f4cwo91?auto=format&fit=crop&q=80&w=800", // Placeholder
            "https://images.unsplash.com/photo-1519494476857-8178c2e6b730?auto=format&fit=crop&q=80&w=800"  // Placeholder
        ],
        badge: "Envío Gratis",
        specs: ["Batería 24V", "Plegable", "Hasta 120kg"],
        type: "Motorizada",
        material: "Aluminio",
        width: "46cm"
    },
    {
        id: "2",
        slug: "cama-ortopedica-electrica",
        name: "Cama Ortopédica Eléctrica",
        description: "Cama ortopédica motorizada con control remoto, regulación de altura, respaldo y piecera. Compatible con colchones antiescaras.",
        price: 3200000,
        category: "alquileres", // Also listed in 'alquileres' category context
        image: "https://images.unsplash.com/photo-1512918580421-32c29921e35d?auto=format&fit=crop&q=80&w=800",
        badge: "Nuevo",
        specs: ["Control Remoto", "3 Movimientos", "Colchón Incluido"],
    },
    {
        id: "3",
        slug: "plantillas-deportivas-pro",
        name: "Plantillas Deportivas Pro",
        description: "Plantillas diseñadas para alto rendimiento deportivo. Absorben el impacto y previenen lesiones. Realizadas a medida tras estudio de marcha.",
        price: 45000,
        category: "plantillas",
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=800",
        specs: ["Amortiguación", "Arco Soporte", "Transpirables"],
    },
    {
        id: "4",
        slug: "andador-aluminio-plegable",
        name: "Andador de Aluminio Plegable",
        description: "Andador liviano de aluminio con doble función (fijo y paso a paso). Regulable en altura y fácil de plegar para transportar.",
        price: 85000,
        category: "movilidad",
        image: "https://plus.unsplash.com/premium_photo-1664302152990-264b9eb9598c?auto=format&fit=crop&q=80&w=800",
        badge: "Oferta",
        specs: ["Liviano", "Regulable", "Con Ruedas"],
        type: "Manual",
        material: "Aluminio"
    },
    {
        id: "5",
        slug: "muletas-aluminio",
        name: "Muletas de Aluminio (Par)",
        price: 35000,
        description: "Par de muletas de aluminio regulables en altura. Axilearas y empuñaduras de goma espuma de alta densidad.",
        category: "movilidad",
        image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800",
        specs: ["Axileras", "Regulables", "Goma Antideslizante"],
        material: "Aluminio"
    },
    {
        id: "6",
        slug: "scooter-movilidad-4-ruedas",
        name: "Scooter de Movilidad 4 Ruedas",
        description: "Scooter eléctrico de 4 ruedas, ideal para exteriores. Gran estabilidad, canasto portaobjetos y asiento giratorio.",
        price: 2800000,
        category: "movilidad",
        image: "https://images.unsplash.com/photo-1612831661881-5996811d7b8d?auto=format&fit=crop&q=80&w=800",
        badge: "Envío Gratis",
        specs: ["Autonomía 20km", "Canasto", "Luces LED"],
        type: "Motorizada"
    },
    {
        id: "7",
        slug: "ferula-tobillo-walker",
        name: "Férula de Tobillo Walker",
        description: "Bota walker con sistema neumático para una inmovilización segura y confortable. Ideal para esguinces graves y post-operatorios.",
        price: 120000,
        category: "ortopedia",
        image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=800",
        badge: "Nuevo",
        specs: ["Inmovilizadora", "Neumática", "Rehabilitación"],
    },
    {
        id: "8",
        slug: "alquiler-silla-ruedas",
        name: "Alquiler Silla de Ruedas (Mes)",
        description: "Servicio de alquiler mensual de silla de ruedas manual estándar. Entrega y retiro a domicilio.",
        price: 45000,
        category: "alquileres",
        image: "https://images.unsplash.com/photo-1519494476857-8178c2e6b730?auto=format&fit=crop&q=80&w=800",
        specs: ["Estándar", "Plegable", "Entrega Inmediata"],
        type: "Manual",
        material: "Acero",
        width: "46cm"
    },
];

export const mockCategories: Category[] = [
    {
        id: "1",
        slug: "movilidad",
        name: "Movilidad",
        href: "/movilidad",
        image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
        description: "Sillas de ruedas, andadores y scooters.",
    },
    {
        id: "2",
        slug: "ortopedia",
        name: "Ortopedia",
        href: "/ortopedia",
        image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=800",
        description: "Férulas, botas walker y soportes.",
    },
    {
        id: "3",
        slug: "plantillas",
        name: "Plantillas",
        href: "/servicios/plantillas",
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=800",
        description: "Estudios de marcha y plantillas a medida.",
    },
    {
        id: "4",
        slug: "alquileres",
        name: "Alquileres",
        href: "/alquileres",
        image: "https://images.unsplash.com/photo-1512918580421-32c29921e35d?auto=format&fit=crop&q=80&w=800",
        description: "Soluciones temporales para tu recuperación.",
    },
];
