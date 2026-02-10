import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/shop/product-gallery";
import { ProductInfo } from "@/components/shop/product-info";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Metadata } from "next";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { Product } from "@/lib/mock-data";

export const dynamic = 'force-dynamic';

interface PageProps {
    params: Promise<{ category: string; slug: string }>;
}

async function getProduct(slug: string): Promise<Product | null> {
    try {
        const productsRef = collection(db, "products");
        const q = query(productsRef, where("slug", "==", slug));
        const snapshot = await getDocs(q);

        if (snapshot.empty) return null;

        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Product;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        return {
            title: "Producto No Encontrado | Lamic Ortopedia",
            description: "El producto que buscas no está disponible.",
        };
    }

    return {
        title: `${product.name} | Lamic Ortopedia`,
        description: product.description.substring(0, 160),
        openGraph: {
            images: product.image ? [product.image] : [],
        },
    };
}

export default async function ProductPage({ params }: PageProps) {
    const { category, slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    // Ensure strict category matching implies the product belongs to this category.
    // If not, we might want to redirect or 404, but for now we display it.

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                <Breadcrumbs
                    items={[
                        { label: category, href: `/${category}` },
                        { label: product.name, href: `/${category}/${slug}` }
                    ]}
                />

                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16 mt-8">
                    {/* Left Column: Gallery */}
                    <div className="mb-10 lg:mb-0">
                        <ProductGallery
                            images={product.images || [product.image]}
                            name={product.name}
                        />
                    </div>

                    {/* Right Column: Info */}
                    <div>
                        <ProductInfo
                            product={product}
                            currentUrl={`https://lamic.com.ar/${category}/${slug}`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
