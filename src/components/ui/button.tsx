import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"

// Define custom variants using tailwind classes
const buttonVariantsStyles = {
    default: "bg-[#0056B3] text-white hover:bg-[#004494] shadow-md", // Primary Blue
    primary: "bg-[#0056B3] text-white hover:bg-[#004494] shadow-md", // Primary Blue Alias
    whatsapp: "bg-[#25D366] text-white hover:bg-[#20bd5a] shadow-md", // WhatsApp Green
    outline: "border-2 border-[#0056B3] text-[#0056B3] bg-transparent hover:bg-[#0056B3] hover:text-white",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
}

const buttonSizes = {
    sm: "h-9 rounded-full px-3 text-xs",
    md: "h-11 rounded-full px-6 py-2", // Pill shape
    lg: "h-14 rounded-full px-8 text-lg",
    icon: "h-10 w-10 rounded-full",
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: keyof typeof buttonVariantsStyles;
    size?: keyof typeof buttonSizes;
    asChild?: boolean;
}

// Wrapping with motion for hover effects
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "md", asChild = false, ...props }, ref) => {
        const Comp = motion.button as any; // Using motion.button

        return (
            <Comp
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    buttonVariantsStyles[variant],
                    buttonSizes[size],
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"
