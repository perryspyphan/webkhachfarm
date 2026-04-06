// src/modules/shop/ProductCard.tsx
'use client'

import React from 'react'
import Image from 'next/image'
import { ShoppingCart, Plus } from 'lucide-react'
import { Box, Flex, Typography, Button } from '@/components/ui/antigravity'
import { useCart } from '@/store/useCart'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((state) => state.addItem)

  return (
    <Box className="group relative bg-white rounded-2xl border border-gray-100 p-3 transition-all hover:shadow-xl hover:border-emerald-50/50 hover:-translate-y-1">
      {/* Image Section */}
      <Box className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-50">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        ) : (
          <Flex align="center" justify="center" className="h-full w-full bg-emerald-50/30">
            <Typography variant="h2" className="opacity-20 text-emerald-600">📦</Typography>
          </Flex>
        )}
        
        {/* Quick Add Overlay (Desktop) */}
        <Box className="absolute bottom-2 right-2 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hidden md:block">
          <Button 
            size="icon" 
            variant="primary" 
            className="rounded-full shadow-lg bg-emerald-600 hover:bg-emerald-700"
            onClick={(e) => {
              e.stopPropagation()
              addItem(product)
            }}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </Box>
      </Box>

      {/* Info Section */}
      <Flex direction="col" align="start" gap={1} className="mt-4 px-1">
        <Box className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-700 uppercase tracking-tight">
            {product.group}
          </span>
          {product.stock <= 5 && (
            <span className="text-[10px] font-medium text-orange-600">Sắp hết hàng</span>
          )}
        </Box>
        
        <Typography 
          variant="h3" 
          className="text-gray-900 line-clamp-1 group-hover:text-emerald-700 transition-colors"
        >
          {product.name}
        </Typography>
        
        <Typography variant="caption" className="text-gray-400">
          ĐVT: {product.unit || 'Cái'}
        </Typography>

        <Flex justify="between" align="center" className="w-full mt-3">
          <Typography variant="h3" weight="bold" className="text-emerald-600">
            {formatPrice(product.sell_price)}
          </Typography>
          
          {/* Mobile Quick Add */}
          <Button 
            size="sm" 
            variant="ghost" 
            className="md:hidden text-emerald-600 p-0 h-auto hover:bg-transparent"
            onClick={() => addItem(product)}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </Flex>
      </Flex>
    </Box>
  )
}
