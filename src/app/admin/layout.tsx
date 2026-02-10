"use client";

import { ProtectedRoute, useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LayoutDashboard, Package, LogOut, Plus } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const navigation = [
        { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Productos", href: "/admin/dashboard", icon: Package }, // Reusing dashboard for now
    ];

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-100">
                {/* Admin Navbar */}
                <nav className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex">
                                <div className="flex-shrink-0 flex items-center">
                                    <Link href="/admin/dashboard" className="text-xl font-bold text-[#0056B3]">
                                        Lamic Admin
                                    </Link>
                                </div>
                                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                    {navigation.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={cn(
                                                "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium",
                                                pathname === item.href
                                                    ? "border-[#0056B3] text-gray-900"
                                                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                                            )}
                                        >
                                            <item.icon className="mr-2 h-4 w-4" />
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center">
                                <Button
                                    onClick={() => router.push('/admin/products/new')}
                                    size="sm"
                                    className="mr-4 bg-[#0056B3] hover:bg-[#004494] text-white"
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Nuevo Producto
                                </Button>
                                <Button
                                    onClick={logout}
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Salir
                                </Button>
                            </div>
                        </div>
                    </div>
                </nav>

                <main className="py-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {children}
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
