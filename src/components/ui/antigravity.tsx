// src/components/ui/antigravity.tsx
'use client'

/**
 * Antigravity UI Atomic Primitives
 * A set of "weightless" design components for a premium user experience.
 */

import React from 'react'
import { cn } from '@/lib/utils' // We'll need a utility for shadcn-like class merging

interface BaseProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode
  className?: string
}

export const Box = ({ children, className, ...props }: BaseProps) => (
  <div className={cn('antigravity-box', className)} {...props}>
    {children}
  </div>
)

export const Flex = ({ 
  children, 
  className, 
  align = 'center', 
  justify = 'start', 
  direction = 'row',
  gap = 0,
  ...props 
}: BaseProps & { 
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around'
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse'
  gap?: number | string
}) => {
  const alignMap = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' }
  const justifyMap = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between', around: 'justify-around' }
  const directionMap = { row: 'flex-row', col: 'flex-col', 'row-reverse': 'flex-row-reverse', 'col-reverse': 'flex-col-reverse' }
  
  return (
    <div 
      className={cn(
        'flex',
        directionMap[direction],
        alignMap[align],
        justifyMap[justify],
        className
      )}
      style={{ gap: typeof gap === 'number' ? `${gap * 4}px` : gap }}
      {...props}
    >
      {children}
    </div>
  )
}

export const Grid = ({ 
  children, 
  className, 
  cols = 1, 
  gap = 4,
  ...props 
}: BaseProps & { 
  cols?: number | string | { mobile?: number, tablet?: number, desktop?: number }
  gap?: number
}) => {
  let gridCols = 'grid-cols-1'
  if (typeof cols === 'number') gridCols = `grid-cols-${cols}`
  if (typeof cols === 'object') {
    gridCols = `grid-cols-${cols.mobile || 1} md:grid-cols-${cols.tablet || 3} lg:grid-cols-${cols.desktop || 4}`
  }

  return (
    <div 
      className={cn('grid', gridCols, className)}
      style={{ gap: `${gap * 4}px` }}
      {...props}
    >
      {children}
    </div>
  )
}

export const Typography = ({ 
  children, 
  className, 
  variant = 'body',
  weight = 'normal',
  ...props 
}: BaseProps & { 
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'small'
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
}) => {
  const Component = (variant.startsWith('h') ? variant : 'p') as React.ElementType
  const styleMap = {
    h1: 'text-4xl md:text-5xl tracking-tight',
    h2: 'text-2xl md:text-3xl tracking-tight',
    h3: 'text-xl font-semibold',
    body: 'text-base leading-relaxed',
    caption: 'text-sm text-muted-foreground',
    small: 'text-xs uppercase tracking-wider font-bold'
  }
  const weightMap = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  }

  return (
    <Component 
      className={cn(styleMap[variant], weightMap[weight], className)} 
      {...props}
    >
      {children}
    </Component>
  )
}

export const Button = ({ 
  children, 
  className, 
  variant = 'primary',
  size = 'md',
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon'
}) => {
  const baseStyle = 'inline-flex items-center justify-center rounded-xl font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none'
  const variantMap = {
    primary: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow-md',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground'
  }
  const sizeMap = {
    sm: 'h-9 px-3 text-xs',
    md: 'h-11 px-6 text-sm',
    lg: 'h-13 px-8 text-base',
    icon: 'h-10 w-10'
  }

  return (
    <button className={cn(baseStyle, variantMap[variant], sizeMap[size], className)} {...props}>
      {children}
    </button>
  )
}
