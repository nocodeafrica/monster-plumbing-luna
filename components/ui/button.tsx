import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", asChild = false, ...props }, ref) => {
    
    let baseStyles = "inline-flex items-center justify-center whitespace-nowrap text-sm font-bold uppercase tracking-widest ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flecto-micro "
    
    if (variant === "default") baseStyles += "bg-amber-500 text-obsidian hover:bg-amber-400 shadow-[var(--shadow-hard-white)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all "
    if (variant === "destructive") baseStyles += "bg-red-500 text-white hover:bg-red-500/90 "
    if (variant === "outline") baseStyles += "border-2 border-amber-500 text-amber-500 bg-transparent hover:bg-amber-500 hover:text-obsidian shadow-[var(--shadow-hard-white)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all "
    if (variant === "secondary") baseStyles += "bg-obsidian-lighter text-white hover:bg-white/20 "
    if (variant === "ghost") baseStyles += "hover:bg-white/10 hover:text-white "
    if (variant === "link") baseStyles += "text-amber-500 underline-offset-4 hover:underline "
    
    if (size === "default") baseStyles += "h-14 px-8 py-2 "
    if (size === "sm") baseStyles += "h-9 px-3 "
    if (size === "lg") baseStyles += "h-16 px-10 text-base "
    if (size === "icon") baseStyles += "h-10 w-10 "

    const finalClassName = baseStyles + className;

    if (asChild) {
      // Very basic Slot implementation for Next/Link using any child element
      const child = React.Children.only(props.children) as React.ReactElement<{className?: string}>;
      return React.cloneElement(child, {
        ...props,
        className: finalClassName + " " + (child.props.className || "")
      } as React.HTMLAttributes<HTMLElement>)
    }

    return (
      <button
        className={finalClassName}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
