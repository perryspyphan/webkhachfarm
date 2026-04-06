// src/app/shop/page.tsx
/**
 * Shop Page - Customer Storefront
 * Next.js 16 Server Component for SEO-friendly data fetching.
 * Optimized with Turbopack caching.
 */

import React from 'react'
import { productService } from '@/services/productService'
import ProductList from '@/modules/shop/ProductList'
import { Box, Flex, Typography } from '@/components/ui/antigravity'
import { ShoppingBag, Star, Zap } from 'lucide-react'

// Metadata for SEO
export const metadata = {
  title: 'Cửa hàng Nông sản - Antigravity Customer Storefront',
  description: 'Trải nghiệm mua sắm nông sản sạch, hiện đại và nhanh chóng.',
}

export default async function ShopPage() {
  // 1. Server-side Data Fetching
  const products = await productService.getAvailableProducts()

  return (
    <Box className="min-h-screen bg-white">
      {/* Hero Section */}
      <Box className="relative bg-emerald-900 overflow-hidden py-16 md:py-24">
        <Box className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <Box className="max-w-7xl mx-auto px-6 relative z-10">
          <Flex direction="col" align="start" gap={4} className="max-w-2xl">
            <Flex gap={2} className="bg-emerald-800/50 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-700/50">
              <Zap className="h-4 w-4 text-emerald-400 fill-emerald-400" />
              <Typography variant="small" className="text-emerald-300">Nông sản sạch từ nông trại</Typography>
            </Flex>
            
            <Typography variant="h1" weight="bold" className="text-white leading-tight">
              Sản phẩm tươi ngon, <br /> 
              <span className="text-emerald-400">Giao hàng tận nơi.</span>
            </Typography>
            
            <Typography variant="body" className="text-emerald-100/70 text-lg">
              Trải nghiệm mua sắm hiện đại với tiêu chuẩn chất lượng cao nhất. 
              Sử dụng hệ thống Antigravity UI cho tốc độ và sự mượt mà.
            </Typography>
          </Flex>
        </Box>
        
        {/* Floating Decorative Elements */}
        <Box className="absolute right-[10%] top-1/2 -translate-y-1/2 opacity-20 hidden lg:block scale-150">
          <ShoppingBag className="h-48 w-48 text-emerald-300" />
        </Box>
      </Box>

      {/* Main Shop Content */}
      <Box className="max-w-7xl mx-auto px-6 py-12">
        <Flex justify="between" align="center" className="mb-10">
          <Flex gap={3}>
            <Box className="h-10 w-1 px-0 bg-emerald-600 rounded-full" />
            <Typography variant="h2" weight="bold" className="text-gray-900 tracking-tight">Sản phẩm nổi bật</Typography>
          </Flex>
          <Flex gap={4} className="hidden md:flex">
            <Flex gap={1} className="text-gray-400">
               <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" />
               <Typography variant="caption">Chất lượng 5 sao</Typography>
            </Flex>
            <Flex gap={1} className="text-gray-400">
               <Zap className="h-4 w-4 fill-emerald-500 text-emerald-500" />
               <Typography variant="caption">Giao hàng cực nhanh</Typography>
            </Flex>
          </Flex>
        </Flex>

        {/* ProductList is a Client Component but receives server-fetched data */}
        <ProductList initialProducts={products} />
      </Box>
    </Box>
  )
}
