"use client";

import { useRef } from "react";
import { mockProducts } from "@/lib/mock-data";
import { ProductCard } from "@/components/ui/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function BestSellersCarousel() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === "left" ? -300 : 300;
            current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section className="py-16 bg-[#F8F9FA]">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading title="Más Vendidos" href="/productos" />

                <div className="relative group">
                    {/* Scroll Buttons - Visible on Desktop */}
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 hidden md:flex bg-white shadow-lg"
                        onClick={() => scroll("left")}
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 hidden md:flex bg-white shadow-lg"
                        onClick={() => scroll("right")}
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Button>

                    {/* Carousel Container */}
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
                    >
                        {mockProducts.map((product) => (
                            <div key={product.id} className="min-w-[70vw] sm:min-w-[45vw] md:min-w-[300px] snap-start">
                                <ProductCard product={product} className="h-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
