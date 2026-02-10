"use client";

import { useEffect, useState } from "react";
import {
    collection,
    onSnapshot,
    query,
    where,
    QueryConstraint
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Product } from "@/lib/mock-data"; // We keep the interface from mock-data or move it here

export function useProducts({ category }: { category?: string } = {}) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);

        try {
            const productsRef = collection(db, "products");
            let q = query(productsRef);

            if (category) {
                // Ensure to create composite index in Firebase Console if sorting required later
                // For now simple filtering
                q = query(productsRef, where("category", "==", category));
            }

            const unsubscribe = onSnapshot(q, (snapshot) => {
                const productsData = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                })) as Product[];

                setProducts(productsData);
                setLoading(false);
            }, (err) => {
                console.error("Error fetching products:", err);
                setError("Error al cargar productos");
                setLoading(false);
            });

            return () => unsubscribe();
        } catch (err) {
            console.error("Error setting up listener:", err);
            setError("Error de conexión");
            setLoading(false);
        }
    }, [category]);

    return { products, loading, error };
}
