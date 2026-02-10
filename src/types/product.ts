export interface Product {
    id: string;
    slug: string; // e.g., 'silla-motorizada-city'
    name: string;
    category: 'movilidad' | 'descanso' | 'ortesis';
    price: number;
    isRental: boolean;
    specs: {
        material: string;
        weight: string;
    };
    images: string[];
}
