// src/app/page.tsx
import { redirect } from 'next/navigation'

/**
 * Root Landing Page
 * Redirecting to /shop module for Customer Storefront entry.
 */

export default function HomePage() {
  redirect('/shop')
}
