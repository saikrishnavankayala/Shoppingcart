export interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface Invoice {
  id?: string;
  customerName: string;
  invoiceDate: string;
  subtotal: number;
  discount: number;
  sgst: number;
  cgst: number;
  totalAmount: number;
}
