import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    href?: string;
    className?: string;
}

export function SectionHeading({ title, href, className }: SectionHeadingProps) {
    return (
        <div className={cn("flex items-center justify-between mb-8", className)}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1D2534] tracking-tight">
                {title}
            </h2>
            {href && (
                <Link
                    href={href}
                    className="group flex items-center text-sm font-semibold text-[#0056B3] hover:text-[#004494] transition-colors"
                >
                    Ver todo
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
            )}
        </div>
    );
}
