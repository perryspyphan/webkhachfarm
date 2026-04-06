// src/modules/shop/ProductList.tsx
'use client'

import React, { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, PackageX, RefreshCw } from 'lucide-react'
import { Box, Flex, Grid, Typography, Button } from '@/components/ui/antigravity'
import ProductCard from './ProductCard'
import type { Product, ProductGroup } from '@/types'

interface ProductListProps {
  initialProducts: Product[]
}

const GROUPS: ProductGroup[] = ['Trái cây', 'Rau củ', 'Thực phẩm', 'Đồ uống', 'Khác']

export default function ProductList({ initialProducts }: ProductListProps) {
  const [search, setSearch] = useState('')
  const [activeGroup, setActiveGroup] = useState<string>('all')

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      const matchesSearch = !search || 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.code.toLowerCase().includes(search.toLowerCase())
      
      const matchesGroup = activeGroup === 'all' || p.group === activeGroup
      
      return matchesSearch && matchesGroup
    })
  }, [initialProducts, search, activeGroup])

  const getCount = (group: string) => {
    if (group === 'all') return initialProducts.length
    return initialProducts.filter(p => p.group === group).length
  }

  return (
    <Box className="w-full">
      {/* Search & Filters Toolbar */}
      <Flex direction="col" gap={6} className="mb-8 md:flex-row md:items-center md:justify-between sticky top-0 z-40 bg-white/80 backdrop-blur-md py-4 -mx-4 px-4">
        <Box className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm sản phẩm..."
            className="w-full h-12 pl-12 pr-4 rounded-2xl bg-emerald-50/30 border border-emerald-100/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-gray-900"
          />
        </Box>

        <Flex gap={2} className="overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
          <Button
            variant={activeGroup === 'all' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveGroup('all')}
            className={activeGroup === 'all' ? 'bg-emerald-600' : 'text-gray-500'}
          >
            Tất cả
          </Button>
          {GROUPS.map((group) => (
            <Button
              key={group}
              variant={activeGroup === group ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setActiveGroup(group)}
              className={activeGroup === group ? 'bg-emerald-600' : 'bg-emerald-50/50 text-emerald-700 hover:bg-emerald-100'}
            >
              {group}
              <span className="ml-2 px-1.5 py-0.5 rounded-full bg-black/5 text-[10px] font-bold">
                {getCount(group)}
              </span>
            </Button>
          ))}
        </Flex>
      </Flex>

      {/* Grid Display */}
      {filteredProducts.length === 0 ? (
        <Flex direction="col" align="center" justify="center" className="py-24 text-center">
          <Box className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
            <PackageX className="h-10 w-10 text-emerald-200" />
          </Box>
          <Typography variant="h3" className="text-gray-900 mb-2">Không tìm thấy sản phẩm</Typography>
          <Typography variant="caption" className="mb-6">Hãy thử thay đổi từ khóa hoặc danh mục khác.</Typography>
          <Button 
            variant="outline" 
            onClick={() => { setSearch(''); setActiveGroup('all') }}
            className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            Xóa bộ lọc
          </Button>
        </Flex>
      ) : (
        <Grid cols={{ mobile: 1, tablet: 3, desktop: 4 }} gap={6}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Grid>
      )}
    </Box>
  )
}
