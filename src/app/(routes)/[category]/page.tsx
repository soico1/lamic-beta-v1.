import { ProductCard } from "@/components/ui/product-card";
import { FilterSidebar } from "@/components/shop/filter-sidebar";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { notFound } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where, getFirestore } from "firebase/firestore";
import { Product } from "@/lib/mock-data";

// Next.js Server Components caching can be aggressive.
// Force dynamic rendering since we depend on searchParams and db
export const dynamic = 'force-dynamic';

interface PageProps {
    params: Promise<{ category: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function getProducts(category: string, filters: any) {
    // In a real app with large data, we would build a complex Firestore query here.
    // However, Firestore query capabilities are limited (can't do multiple inequality filters easily).
    // For this size, fetching category and filtering in memory is acceptable, 
    // OR we fetch all and filter.
    // Let's fetch by category at least.

    // Note: 'db' initialized in lib/firebase might strictly be client-side SDK. 
    // It works in Server Components but efficiency varies.

    try {
        const productsRef = collection(db, "products");
        const q = query(productsRef, where("category", "==", category));
        const snapshot = await getDocs(q);

        const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];

        // In-memory filter for the rest
        return products.filter(product => {
            if (filters.type && product.type !== filters.type) return false;
            if (filters.material && product.material !== filters.material) return false;
            if (filters.width && product.width !== filters.width) return false;
            return true;
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
    const { category } = await params;
    const searchParamsValue = await searchParams;

    const validCategories = ["movilidad", "ortopedia", "alquileres", "plantillas"];

    if (!validCategories.includes(category)) {
        notFound();
    }

    const filteredProducts = await getProducts(category, searchParamsValue);

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">

                <div className="mb-6">
                    <Breadcrumbs items={[{ label: category, href: `/${category}` }]} />
                    <h1 className="text-3xl font-bold tracking-tight text-[#1D2534] capitalize mt-4">{category}</h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Mostrando {filteredProducts.length} productos
                    </p>
                </div>

                <div className="lg:grid lg:grid-cols-4 lg:gap-x-8 xl:gap-x-12">
                    {/* Sidebar */}
                    <aside>
                        <h2 className="sr-only">Filtros</h2>
                        <FilterSidebar />
                    </aside>

                    {/* Product Grid */}
                    <div className="mt-6 lg:col-span-3 lg:mt-0">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-gray-50 rounded-xl">
                                <p className="text-lg text-gray-500">No se encontraron productos con estos filtros.</p>
                                <p className="text-sm text-gray-400 mt-2">Prueba "Limpiar Filtros" o verifica que hayas cargado datos en el Admin.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
