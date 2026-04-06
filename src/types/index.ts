// src/types/index.ts

/**
 * Product & Category Types
 * Derived from Admin Project (yay) with security exclusions.
 */

export type ProductType = 'Hàng hóa' | 'Dịch vụ' | 'Combo - Đóng gói'
export type ProductGroup = 'Trái cây' | 'Rau củ' | 'Thực phẩm' | 'Đồ uống' | 'Khác'

export interface Category {
  id: string
  name: ProductGroup
  slug: string
}

export interface Product {
  id: string
  code: string
  name: string
  group: ProductGroup
  type: ProductType
  sell_price: number
  stock: number
  unit: string | null
  image_url: string | null
  can_sell_direct: boolean
  description: string | null // Mapped from Product.note
  created_at: string
  // Note: cost_price, supplier_id, and supplier_name are strictly excluded for security.
}

/**
 * Cart & Shopping Types
 */

export interface CartItem extends Product {
  quantity: number
}

/**
 * Order & Checkout Types
 * Aligned with public.orders and public.order_items schema in Supabase.
 */

export type OrderWorkflowStatus = 
  | 'Chờ xác nhận' 
  | 'Đã xác nhận' 
  | 'Đang giao' 
  | 'Hoàn thành' 
  | 'Đã hủy'

export interface Order {
  id: string
  customer_id: string
  total: number
  workflow_status: OrderWorkflowStatus
  ordered_at: string
  shipping_address?: string
  note?: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_code: string
  product_name: string
  quantity: number
  unit_price: number
  unit: string | null
}
