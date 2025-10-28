import { ShoppingBag, Phone, MapPin, Calendar } from 'lucide-react';
import type { Product } from '../types';

interface InvoiceProps {
  customerName: string;
  products: Product[];
  overallPrice: number;
  discount: number;
  subtotal: number;
  sgst: number;
  cgst: number;
  totalAmount: number;
  invoiceDate: string;
}

export function Invoice({
  customerName,
  products,
  overallPrice,
  discount,
  subtotal,
  sgst,
  cgst,
  totalAmount,
  invoiceDate,
}: InvoiceProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto" id="invoice">
      <div className="border-b-2 border-emerald-600 pb-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-3 rounded-lg">
              <ShoppingBag className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Sai Srinivasa Grocery Shop</h1>
              <p className="text-sm text-gray-600">Your trusted neighborhood store</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-emerald-600">INVOICE</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <MapPin size={16} className="mt-1 text-emerald-600" />
            <div>
              <p>7-142, Main Road, Chebrolu</p>
              <p>Eluru District, Andhra Pradesh</p>
              <p>Opposite Patanjali Stores</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-emerald-600" />
              <span>(+91) 6300260522, (+91) 9998887770</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-emerald-600" />
              <span>{invoiceDate}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">GSTIN:</span> 03AWBPP8756K592
          </p>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-gray-700">
          <span className="font-semibold">Customer Name:</span>
          <span className="ml-2 text-lg text-gray-900">{customerName}</span>
        </p>
      </div>

      <div className="overflow-x-auto mb-6">
        <table className="w-full">
          <thead className="bg-emerald-50 border-b-2 border-emerald-600">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Product ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Qty</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Rate</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product, index) => (
              <tr key={index}>
                <td className="px-4 py-3 text-sm text-gray-900">{product.id}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{product.name}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-right">{product.quantity}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-right">₹{product.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                  ₹{product.totalPrice.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t-2 border-gray-200 pt-4">
        <div className="flex flex-col items-end space-y-2">
          <div className="flex justify-between w-64 text-gray-700">
            <span>Total Amount:</span>
            <span className="font-semibold">₹{overallPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between w-64 text-green-600">
            <span>Discount (2%):</span>
            <span className="font-semibold">-₹{discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between w-64 text-gray-700 pt-2 border-t border-gray-200">
            <span>Subtotal:</span>
            <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between w-64 text-gray-600 text-sm">
            <span>SGST (12%):</span>
            <span>₹{sgst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between w-64 text-gray-600 text-sm">
            <span>CGST (12%):</span>
            <span>₹{cgst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between w-64 text-lg font-bold text-gray-900 pt-2 border-t-2 border-emerald-600">
            <span>Invoice Total:</span>
            <span className="text-emerald-600">₹{totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t-2 border-gray-200 text-center">
        <p className="text-lg font-semibold text-emerald-600 mb-1">Thank You for Shopping!</p>
        <p className="text-gray-600">Visit Again</p>
      </div>
    </div>
  );
}
