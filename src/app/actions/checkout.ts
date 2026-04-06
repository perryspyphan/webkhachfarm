// src/app/actions/checkout.ts
'use client'

import { supabase } from '@/lib/supabase'
import type { CartItem } from '@/types'

/**
 * Server Action (Simulation/Client Wrapper) for Order Checkout.
 * In a full Next.js 16 setup, this would be a 'use server' function.
 * 
 * Logic:
 * 1. Identify customer via Supabase Auth session.
 * 2. Create record in public.orders.
 * 3. Bulk insert items into public.order_items.
 */

export async function checkout(items: CartItem[], total: number, note?: string) {
  try {
    // 1. Get User Session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    if (sessionError || !session) {
      throw new Error('Bạn cần đăng nhập để thanh toán')
    }

    const authId = session.user.id

    // 2. Map Auth ID to Customer ID
    const { data: customer, error: customerError } = await supabase
      .from('customers')
      .select('id')
      .eq('auth_id', authId) // Requirement: Link auth_id to public.customers
      .single()

    if (customerError || !customer) {
      // Fallback or Handle Error
      console.error('Customer profile not found for auth_id:', authId)
      throw new Error('Không tìm thấy thông tin khách hàng. Vui lòng cập nhật hồ sơ.')
    }

    const customerId = customer.id

    // 3. Create Order ID (SP-style or UUID)
    // For simplicity, we'll let Supabase generate UUID or use a helper
    const orderId = `ORD-${Date.now().toString().slice(-8)}`

    // 4. Insert Order
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        id: orderId,
        customer_id: customerId,
        total: total,
        workflow_status: 'Chờ xác nhận',
        ordered_at: new Date().toISOString(),
        note: note || null,
      })
      .select()
      .single()

    if (orderError) throw orderError

    // 5. Insert Order Items
    const orderItems = items.map(item => ({
      order_id: orderId,
      product_id: item.id,
      product_code: item.code,
      product_name: item.name,
      quantity: item.quantity,
      unit_price: item.sell_price,
      unit: item.unit
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    return { 
      success: true, 
      orderId 
    }

  } catch (error: any) {
    console.error('Checkout Error:', error)
    return { 
      success: false, 
      error: error.message || 'Thanh toán thất bại. Vui lòng thử lại.' 
    }
  }
}
