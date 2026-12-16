'use client'

import { useEffect, useState } from 'react'
import { baseUrl } from '@/app/utility'

export interface Product {
    id: string
    name: string
    price: number
    volume: string
    img: string
}

export function useProducts() {
    const [items, setItems] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        (async () => {
            try {
                const response = await fetch(`${baseUrl}/products`)

                if (!response.ok) {
                    throw new Error(`${response.status}: ${response.statusText}`)
                }

                const data: Product[] = await response.json()
                setItems(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Something went wrong')
            } finally {
                setLoading(false)
            }
        })()


    }, [])

    return { items, loading, error }
}