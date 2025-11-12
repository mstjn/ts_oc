export interface Plant {
  id: string
  name: string
  category: string
  light: number
  water: number
  cover: string
  price: number
  description: string
}

export interface CartItem {
  name: string
  price: number
  amount: number
}

export interface PaymentResult {
  success: boolean
  transactionId: string
  amount: number
  currency: string
  status: 'succeeded' | 'failed'
  timestamp: string
}


export interface PaymentData {
  amount: number
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
}
