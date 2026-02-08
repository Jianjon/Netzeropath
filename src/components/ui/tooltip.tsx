
import * as React from "react"

interface TooltipProps {
    children: React.ReactNode;
    asChild?: boolean;
    className?: string;
    side?: 'top' | 'right' | 'bottom' | 'left';
    sideOffset?: number;
    [key: string]: unknown;
}

export const TooltipProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>

export const Tooltip = ({ children }: { children: React.ReactNode }) => (
    <div className="group relative inline-block">{children}</div>
)

export const TooltipTrigger = ({ children, asChild, ...props }: TooltipProps) => {
    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<Record<string, unknown>>, props);
    }
    return <span {...props}>{children}</span>;
}

export const TooltipContent = ({ children, className, ...props }: TooltipProps) => (
    <div
        className={`hidden group-hover:block absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 overflow-hidden rounded-md bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-slate-100 shadow-md ${className || ''}`}
        {...props}
    >
        {children}
    </div>
)
