// src/components/layout/Header.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { ShoppingBag, Search, User, Menu } from 'lucide-react'
import { Box, Flex, Typography, Button } from '@/components/ui/antigravity'
import { useCart } from '@/store/useCart'

import { useShallow } from 'zustand/react/shallow'

export default function Header() {
  const [mounted, setMounted] = React.useState(false)
  const { itemCount, openCart } = useCart(
    useShallow((state) => ({
      itemCount: state.itemCount(),
      openCart: state.openCart,
    }))
  )

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <Box className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <Box className="max-w-7xl mx-auto px-6 h-20">
        <Flex justify="between" align="center" className="h-full">
          {/* Logo */}
          <Link href="/shop" className="flex items-center gap-3 group">
            <Box className="h-10 w-10 bg-emerald-600 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
              <ShoppingBag className="text-white h-6 w-6" />
            </Box>
            <Flex direction="col" align="start" className="leading-tight">
              <Typography variant="h3" weight="bold" className="text-gray-900 tracking-tighter">FARM</Typography>
              <Typography variant="small" className="text-emerald-600">Storefront</Typography>
            </Flex>
          </Link>

          {/* Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm font-semibold text-gray-900 hover:text-emerald-600 transition-colors">Cửa hàng</Link>
            <Link href="#" className="text-sm font-medium text-gray-500 hover:text-emerald-600 transition-colors">Bộ sưu tập</Link>
            <Link href="#" className="text-sm font-medium text-gray-500 hover:text-emerald-600 transition-colors">Về chúng tôi</Link>
          </nav>

          {/* Actions */}
          <Flex gap={2}>
            <Button variant="ghost" size="icon" className="hidden md:flex rounded-full text-gray-400 hover:text-emerald-600 hover:bg-emerald-50">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-gray-400 hover:text-emerald-600 hover:bg-emerald-50">
              <User className="h-5 w-5" />
            </Button>
            
            <Box className="relative">
              <Button 
                variant="primary" 
                size="md" 
                onClick={openCart}
                className="rounded-full bg-gray-900 hover:bg-gray-800 text-white gap-3 px-5 shadow-lg shadow-gray-200"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="hidden sm:inline">Giỏ hàng</span>
                {mounted && itemCount > 0 && (
                  <span className="flex items-center justify-center bg-emerald-500 text-[10px] font-black text-white rounded-full h-5 w-5 animate-in zoom-in">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Box>

            <Button variant="ghost" size="icon" className="md:hidden rounded-full text-gray-400">
              <Menu className="h-6 w-6" />
            </Button>
          </Flex>
        </Flex>
      </Box>
    </Box>
  )
}
