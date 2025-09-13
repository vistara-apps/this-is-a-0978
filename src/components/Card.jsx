import React from 'react'

export function Card({ children, variant = 'default', className = '', ...props }) {
  const variants = {
    default: 'card',
    featured: 'card border-2 border-accent',
  }

  return (
    <div className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}