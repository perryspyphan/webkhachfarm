// src/modules/cart/CartDrawer.tsx
'use client'

import React, { useState } from 'react'
import { ShoppingBag, X, Minus, Plus, Trash2, ArrowRight, Loader2 } from 'lucide-react'
import { Box, Flex, Typography, Button } from '@/components/ui/antigravity'
import { useCart } from '@/store/useCart'
import { formatPrice, cn } from '@/lib/utils'

import { useShallow } from 'zustand/react/shallow'

export default function CartDrawer() {
  const [mounted, setMounted] = React.useState(false)
  const { cart, isOpen, closeCart, removeItem, updateQty, clear, total } = useCart(
    useShallow((state) => ({
      cart: state.items,
      isOpen: state.isOpen,
      closeCart: state.closeCart,
      removeItem: state.removeItem,
      updateQty: state.updateQty,
      clear: state.clear,
      total: state.total,
    }))
  )

  const [isCheckingOut, setIsCheckingOut] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <Box 
        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />
      
      {/* Sidebar Drawer */}
      <Box className={cn(
        "fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out transform",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Header */}
        <Flex justify="between" align="center" className="p-6 border-b border-gray-100">
          <Flex gap={3}>
            <ShoppingBag className="text-emerald-600 h-6 w-6" />
            <Typography variant="h3" weight="bold">Giỏ hàng</Typography>
            <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-2 py-1 rounded-full">{cart.length} sản phẩm</span>
          </Flex>
          <Button size="icon" variant="ghost" onClick={closeCart} className="rounded-full hover:bg-gray-50">
            <X className="h-5 w-5 text-gray-400" />
          </Button>
        </Flex>

        {/* Content */}
        <Box className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <Flex direction="col" align="center" justify="center" className="h-full py-12 text-center">
              <Box className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                <ShoppingBag className="h-10 w-10 text-emerald-200" />
              </Box>
              <Typography variant="body" className="text-gray-500 mb-6">Giỏ hàng hiện đang trống</Typography>
              <Button variant="outline" onClick={closeCart} className="rounded-full text-emerald-700 border-emerald-200">Bắt đầu mua sắm</Button>
            </Flex>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <Flex key={item.id} gap={4} align="start" className="group">
                  <Box className="relative h-20 w-20 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0">
                    {item.image_url && <img src={item.image_url} alt={item.name} className="object-cover w-full h-full" />}
                  </Box>
                  <Flex direction="col" align="start" className="flex-1 min-w-0">
                    <Typography variant="body" weight="semibold" className="line-clamp-1 text-gray-900 group-hover:text-emerald-700 transition-colors">
                      {item.name}
                    </Typography>
                    <Typography variant="caption" className="text-gray-400 mb-2">Đơn giá: {formatPrice(item.sell_price)}</Typography>
                    
                    <Flex justify="between" className="w-full">
                      <Flex className="bg-gray-50 rounded-lg p-1 border border-gray-100">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 rounded-md hover:bg-white hover:shadow-sm"
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Typography className="w-8 text-center text-xs font-bold">{item.quantity}</Typography>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 rounded-md hover:bg-white hover:shadow-sm"
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </Flex>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-gray-300 hover:text-red-500 h-8 w-8"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </Flex>
                  </Flex>
                </Flex>
              ))}
            </div>
          )}
        </Box>

        {/* Footer */}
        {cart.length > 0 && (
          <Box className="p-6 border-t border-gray-100 bg-gray-50/50">
            <Flex justify="between" className="mb-6">
              <Typography variant="body" className="text-gray-500">Tạm tính</Typography>
              <Typography variant="h2" weight="bold" className="text-emerald-700">
                {formatPrice(total())}
              </Typography>
            </Flex>
            
            <Flex gap={3}>
              <Button 
                variant="outline" 
                className="flex-1 rounded-2xl border-gray-200 text-gray-500 hover:border-red-200 hover:text-red-600 mb-0"
                onClick={clear}
              >
                Xóa tất cả
              </Button>
              <Button 
                variant="primary" 
                className="flex-[2] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                onClick={() => setIsCheckingOut(true)}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? <Loader2 className="animate-spin h-5 w-5 mr-3" /> : null}
                Thanh toán <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Flex>
          </Box>
        )}
      </Box>
    </>
  )
}
