"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useRouter } from "next/navigation";
import { doc, setDoc, addDoc, collection, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Product } from "@/lib/mock-data";
import { Plus, X, Upload } from "lucide-react";
import Image from "next/image";

interface ProductFormProps {
    initialData?: Product;
}

// Form specific interface to handle specs as object array
interface ProductFormData extends Omit<Product, 'specs'> {
    specs: { value: string }[];
}

export function ProductForm({ initialData }: ProductFormProps) {
    const router = useRouter();
    const [uploading, setUploading] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image || null);

    const defaultSpecs = initialData?.specs?.map(s => ({ value: s })) || [{ value: "" }];

    const { register, control, handleSubmit, setValue, watch, formState: { errors } } = useForm<ProductFormData>({
        defaultValues: {
            ...initialData,
            name: initialData?.name || "",
            slug: initialData?.slug || "",
            price: initialData?.price || 0,
            category: initialData?.category || "movilidad",
            description: initialData?.description || "",
            specs: defaultSpecs,
            type: initialData?.type || "Manual",
            material: initialData?.material || "Aluminio",
            width: initialData?.width || "46cm",
        } as any,
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "specs",
    });

    const categories = [
        { value: "movilidad", label: "Movilidad" },
        { value: "ortopedia", label: "Ortopedia" },
        { value: "plantillas", label: "Plantillas" },
        { value: "alquileres", label: "Alquileres" },
    ];

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/ /g, "-")
            .replace(/[^\w-]+/g, "");
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const storageRef = ref(storage, `products/${Date.now()}_${file.name}`);
            const snapshot = await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(snapshot.ref);

            setValue("image", downloadURL);
            setImagePreview(downloadURL);
            toast.success("Imagen subida correctamente");
        } catch (error) {
            console.error("Error uploading image:", error);
            toast.error("Error al subir la imagen");
        } finally {
            setUploading(false);
        }
    };

    const onSubmit = async (data: ProductFormData) => {
        try {
            // Transform back to Product interface
            const payload: any = {
                ...data,
                specs: data.specs.map(s => s.value).filter(Boolean), // Remove empty strings
            };

            if (!payload.slug) {
                payload.slug = generateSlug(payload.name);
            }

            if (initialData?.id) {
                // Update
                const docRef = doc(db, "products", initialData.id);
                await updateDoc(docRef, payload);
                toast.success("Producto actualizado");
            } else {
                // Create
                await addDoc(collection(db, "products"), payload);
                toast.success("Producto creado");
            }
            router.push("/admin/dashboard");
            router.refresh();
        } catch (error) {
            console.error("Error saving product:", error);
            toast.error("Error al guardar el producto");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl bg-white p-8 rounded-xl shadow-sm">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">

                {/* Name */}
                <div className="sm:col-span-4">
                    <label className="block text-sm font-medium text-gray-700">Nombre del Producto</label>
                    <div className="mt-1">
                        <input
                            {...register("name", { required: "El nombre es obligatorio" })}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0056B3] focus:ring-[#0056B3] sm:text-sm p-2 border"
                            placeholder="Silla de Ruedas Motorizada"
                            onBlur={(e) => {
                                if (!initialData) setValue("slug", generateSlug(e.target.value));
                            }}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                </div>

                {/* Slug */}
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Slug (URL)</label>
                    <div className="mt-1">
                        <input
                            {...register("slug", { required: "El slug es obligatorio" })}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0056B3] focus:ring-[#0056B3] sm:text-sm p-2 border bg-gray-50"
                        />
                    </div>
                </div>

                {/* Price */}
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Precio</label>
                    <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <span className="text-gray-500 sm:text-sm">$</span>
                        </div>
                        <input
                            type="number"
                            {...register("price", { valueAsNumber: true })}
                            className="block w-full rounded-md border-gray-300 pl-7 focus:border-[#0056B3] focus:ring-[#0056B3] sm:text-sm p-2 border"
                            placeholder="0.00"
                        />
                    </div>
                </div>

                {/* Category */}
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Categoría</label>
                    <div className="mt-1">
                        <select
                            {...register("category")}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0056B3] focus:ring-[#0056B3] sm:text-sm p-2 border"
                        >
                            {categories.map((cat) => (
                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Filters (Type, Material, Width) */}
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Tipo</label>
                    <select {...register("type")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                        <option value="">Seleccionar...</option>
                        <option value="Motorizada">Motorizada</option>
                        <option value="Manual">Manual</option>
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Material</label>
                    <select {...register("material")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                        <option value="">Seleccionar...</option>
                        <option value="Aluminio">Aluminio</option>
                        <option value="Acero">Acero</option>
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Ancho</label>
                    <select {...register("width")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                        <option value="">Seleccionar...</option>
                        <option value="41cm">41cm</option>
                        <option value="43cm">43cm</option>
                        <option value="46cm">46cm</option>
                    </select>
                </div>


                {/* Description */}
                <div className="sm:col-span-6">
                    <label className="block text-sm font-medium text-gray-700">Descripción</label>
                    <div className="mt-1">
                        <textarea
                            {...register("description")}
                            rows={3}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0056B3] focus:ring-[#0056B3] sm:text-sm p-2 border"
                            placeholder="Descripción detallada del producto..."
                        />
                    </div>
                </div>

                {/* Badge */}
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Etiqueta (Badge)</label>
                    <select {...register("badge")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                        <option value="">Ninguna</option>
                        <option value="Nuevo">Nuevo</option>
                        <option value="Envío Gratis">Envío Gratis</option>
                        <option value="Oferta">Oferta</option>
                    </select>
                </div>

                {/* Specs Array */}
                <div className="sm:col-span-6">
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">Especificaciones</label>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ value: "" })}
                        >
                            <Plus className="h-4 w-4 mr-1" />
                            Agregar
                        </Button>
                    </div>
                    <div className="space-y-2">
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex gap-2">
                                <input
                                    {...register(`specs.${index}.value` as const)}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#0056B3] focus:ring-[#0056B3] sm:text-sm p-2 border"
                                    placeholder="Ej: Peso: 15kg"
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => remove(index)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Image Upload */}
                <div className="sm:col-span-6">
                    <label className="block text-sm font-medium text-gray-700">Imagen Principal</label>
                    <div className="mt-2 flex items-center gap-x-3">
                        {imagePreview ? (
                            <div className="relative h-24 w-24 rounded-lg overflow-hidden border border-gray-200">
                                <Image
                                    src={imagePreview}
                                    alt="Preview"
                                    fill
                                    className="object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setValue("image", "");
                                        setImagePreview(null);
                                    }}
                                    className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-bl"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        ) : (
                            <div className="h-24 w-24 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                                <Image className="h-8 w-8 opacity-20" width={32} height={32} src="/placeholder.svg" alt="" />
                            </div>
                        )}
                        <div>
                            <input
                                type="file"
                                id="image-upload"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => document.getElementById("image-upload")?.click()}
                                disabled={uploading}
                            >
                                <Upload className="mr-2 h-4 w-4" />
                                {uploading ? "Subiendo..." : "Subir Imagen"}
                            </Button>
                            <input type="hidden" {...register("image", { required: "La imagen es obligatoria" })} />
                            {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>}
                        </div>
                    </div>
                </div>

            </div>

            <div className="flex justify-end pt-5">
                <Button
                    type="button"
                    variant="outline"
                    className="mr-3"
                    onClick={() => router.back()}
                >
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    className="bg-[#0056B3] hover:bg-[#004494]"
                >
                    Guardar Producto
                </Button>
            </div>
        </form>
    );
}
