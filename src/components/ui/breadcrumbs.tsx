import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
    label: string;
    href: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
    return (
        <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
                <li>
                    <div>
                        <Link href="/" className="text-gray-400 hover:text-gray-500">
                            <Home className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                            <span className="sr-only">Home</span>
                        </Link>
                    </div>
                </li>
                {items.map((item) => (
                    <li key={item.label}>
                        <div className="flex items-center">
                            <ChevronRight className="h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
                            <Link
                                href={item.href}
                                className="ml-2 text-sm font-medium text-gray-500 hover:text-gray-700 capitalize"
                            >
                                {item.label.replace(/-/g, ' ')}
                            </Link>
                        </div>
                    </li>
                ))}
            </ol>
        </nav>
    );
}
