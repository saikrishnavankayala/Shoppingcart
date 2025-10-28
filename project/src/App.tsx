import { useState } from 'react';
import { ShoppingBag, FileText, Download } from 'lucide-react';
import { ProductForm } from './components/ProductForm';
import { ProductList } from './components/ProductList';
import { Invoice } from './components/Invoice';
import { supabase } from './lib/supabase';
import type { Product } from './types';

function App() {
  const [customerName, setCustomerName] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [showInvoice, setShowInvoice] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const handleRemoveProduct = (index: number) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const overallPrice = products.reduce((sum, p) => sum + p.totalPrice, 0);
  const discount = overallPrice * 0.02;
  const subtotal = overallPrice - discount;
  const sgst = overallPrice * 0.12;
  const cgst = overallPrice * 0.12;
  const totalAmount = subtotal + sgst + cgst;

  const generateInvoice = async () => {
    if (!customerName.trim()) {
      alert('Please enter customer name');
      return;
    }

    if (products.length === 0) {
      alert('Please add at least one product');
      return;
    }

    setIsSubmitting(true);

    try {
      const invoiceDate = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      const { data: invoiceData, error: invoiceError } = await supabase
        .from('invoices')
        .insert({
          customer_name: customerName,
          invoice_date: new Date().toISOString(),
          subtotal: subtotal,
          discount: discount,
          sgst: sgst,
          cgst: cgst,
          total_amount: totalAmount,
        })
        .select()
        .maybeSingle();

      if (invoiceError) throw invoiceError;

      if (invoiceData) {
        const items = products.map(product => ({
          invoice_id: invoiceData.id,
          product_id: product.id,
          product_name: product.name,
          quantity: product.quantity,
          price: product.price,
          total_price: product.totalPrice,
        }));

        const { error: itemsError } = await supabase
          .from('invoice_items')
          .insert(items);

        if (itemsError) throw itemsError;
      }

      setShowInvoice(true);
    } catch (error) {
      console.error('Error saving invoice:', error);
      alert('Failed to save invoice. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const resetForm = () => {
    setCustomerName('');
    setProducts([]);
    setShowInvoice(false);
  };

  const invoiceDate = new Date().toLocaleString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ShoppingBag className="text-emerald-600" size={48} />
            <h1 className="text-4xl font-bold text-gray-800">Shopping Cart & Invoice System</h1>
          </div>
          <p className="text-gray-600">Professional invoice generation for your retail store</p>
        </header>

        {!showInvoice ? (
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Customer Name
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Enter customer name"
              />
            </div>

            <ProductForm onAddProduct={handleAddProduct} />

            <ProductList products={products} onRemoveProduct={handleRemoveProduct} />

            {products.length > 0 && (
              <div className="mt-6 bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <p className="text-sm text-gray-600">Total Items: {products.length}</p>
                    <p className="text-2xl font-bold text-emerald-600">
                      Total: ₹{totalAmount.toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={generateInvoice}
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    <FileText size={20} />
                    {isSubmitting ? 'Generating...' : 'Generate Invoice'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-6 flex justify-center gap-4 print:hidden">
              <button
                onClick={handlePrint}
                className="px-6 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors flex items-center gap-2"
              >
                <Download size={20} />
                Print / Save as PDF
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                New Invoice
              </button>
            </div>

            <Invoice
              customerName={customerName}
              products={products}
              overallPrice={overallPrice}
              discount={discount}
              subtotal={subtotal}
              sgst={sgst}
              cgst={cgst}
              totalAmount={totalAmount}
              invoiceDate={invoiceDate}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
