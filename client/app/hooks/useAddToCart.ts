'use client'

import { baseUrl } from "../utility"

export function useAddToCart() {

    const addToCart = async (id: string) => {
        try {
            const response = await fetch(`${baseUrl}/cart/${id}`, {
                method: 'POST',
                credentials: 'include'
            })

            if (!response.ok) {
                throw new Error(`${response.status}: ${response.statusText}`)
            }

            return await response.json()

        } catch (error) {
            console.error('Add to cart error:', error)
            throw error
        }
    }

    return { addToCart }
}
