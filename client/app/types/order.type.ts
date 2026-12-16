export type OrderItem = {
    id: string
    productId: string | null
    productName: string
    productImage: string
    unitPrice: number
    volume: number
    quantity: number
}

export type Order = {
    id: string
    totalAmount: number
    status: string
    paymentStatus: string
    paymentMethod: string
    customerName: string
    phone: string
    address: string
    city: string
    comment: string | null
    createdAt: string
    orderItems: OrderItem[]
}