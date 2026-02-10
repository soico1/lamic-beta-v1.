"use client";

import { Button } from "@/components/ui/button";
import { mockProducts } from "@/lib/mock-data";
import { collection, addDoc, getDocs, writeBatch, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";
import { useState } from "react";

export function SeedButton() {
    const [loading, setLoading] = useState(false);

    const handleSeed = async () => {
        if (!confirm("Esto eliminará la base de datos actual y cargará los datos de prueba. ¿Seguro?")) return;

        setLoading(true);
        try {
            // 1. Clear existing products (optional, be careful in prod)
            /* 
            const q = query(collection(db, "products"));
            const snapshot = await getDocs(q);
            const batch = writeBatch(db);
            snapshot.docs.forEach((doc) => {
                batch.delete(doc.ref);
            });
            await batch.commit();
            */

            // 2. Add mock products
            // We iterate one by one or batch
            const promises = mockProducts.map(async (product) => {
                const { id, ...data } = product; // Remove ID to let auto-id or keep it? 
                // Let's use auto-ID from Firestore for creating new docs, but keep 'slug' unique conceptually.
                // Or set doc ID to product.id?
                // Let's rely on addDoc (auto ID).
                await addDoc(collection(db, "products"), data);
            });

            await Promise.all(promises);
            toast.success("Datos cargados correctamente");
            window.location.reload();
        } catch (error) {
            console.error(error);
            toast.error("Error al cargar datos");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button onClick={handleSeed} disabled={loading} variant="outline" className="mb-4">
            {loading ? "Cargando..." : "Cargar Datos de Prueba"}
        </Button>
    );
}
