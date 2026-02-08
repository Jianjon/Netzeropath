import React from 'react';
import { theme } from './theme';

type Variant = 'h1' | 'h2' | 'h3' | 'body' | 'small' | 'label';

interface TypographyProps {
    variant?: Variant;
    children: React.ReactNode;
    className?: string;
    as?: any;
    color?: string;
}

export const Typography: React.FC<TypographyProps> = ({
    variant = 'body',
    children,
    className = '',
    as,
    color,
}) => {
    const styles = {
        h1: `text-2xl font-bold text-gray-900`,
        h2: `text-xl font-semibold text-gray-800`,
        h3: `text-base font-semibold text-gray-900`,
        body: `text-sm font-normal text-gray-600`,
        small: `text-xs font-normal text-gray-500`,
        label: `text-sm font-medium text-gray-700`,
    };

    const Component = as || (variant.startsWith('h') ? variant : variant === 'label' ? 'label' : 'p');

    // Allow overriding color via prop or className
    const colorClass = color ? `text-[${color}]` : '';

    return (
        <Component className={`${styles[variant]} ${colorClass} ${className}`}>
            {children}
        </Component>
    );
};

export const H1 = (props: Omit<TypographyProps, 'variant'>) => <Typography variant="h1" {...props} />;
export const H2 = (props: Omit<TypographyProps, 'variant'>) => <Typography variant="h2" {...props} />;
export const H3 = (props: Omit<TypographyProps, 'variant'>) => <Typography variant="h3" {...props} />;
export const Text = (props: Omit<TypographyProps, 'variant'>) => <Typography variant="body" {...props} />;
export const Small = (props: Omit<TypographyProps, 'variant'>) => <Typography variant="small" {...props} />;
export const Label = (props: Omit<TypographyProps, 'variant'>) => <Typography variant="label" {...props} />;
