// src/services/productService.ts

import { supabase } from '@/lib/supabase'
import type { Product, ProductGroup } from '@/types'

/**
 * Data Access Layer for Customer Storefront.
 * Optimized for Public / Shoppable items.
 */

export const productService = {
  /**
   * Fetch all products that are available for direct sale.
   * Requirements: can_sell_direct = true AND stock > 0.
   */
  async getAvailableProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('can_sell_direct', true)
      .gt('stock', 0)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching available products:', error)
      throw new Error('Could not load products')
    }

    return (data || []).map(row => ({
      id: row.id,
      code: row.id, // Using row.id as code as per Admin repo pattern
      name: row.name,
      group: row.group,
      type: row.type,
      sell_price: Number(row.sell_price),
      stock: Number(row.stock),
      unit: row.unit,
      image_url: row.image_url,
      can_sell_direct: row.can_sell_direct,
      description: row.note,
      created_at: row.created_at,
    }))
  },

  /**
   * Fetch a single product by its ID (Slug).
   */
  async getProductById(id: string): Promise<Product | null> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      code: data.id,
      name: data.name,
      group: data.group,
      type: data.type,
      sell_price: Number(data.sell_price),
      stock: Number(data.stock),
      unit: data.unit,
      image_url: data.image_url,
      can_sell_direct: data.can_sell_direct,
      description: data.note,
      created_at: data.created_at,
    }
  },

  /**
   * Fetch products by Category (ProductGroup).
   */
  async getProductsByCategory(group: ProductGroup): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('can_sell_direct', true)
      .eq('group', group)
      .gt('stock', 0)
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []) as unknown as Product[]
  }
}
