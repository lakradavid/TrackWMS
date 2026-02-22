import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { orders } from '../services/api';
import { formatCurrency } from '../utils/currency';

function OrderReceipt() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      const res = await orders.getById(id);
      setOrder(res.data);
    } catch (err) {
      console.error('Failed to load order');
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    window.print();
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
  if (!order) return <div style={{ padding: '40px', textAlign: 'center' }}>Order not found</div>;

  // Get the primary currency from the first item (assuming all items have same currency)
  const primaryCurrency = order.items?.[0]?.currency || 'USD';
  const subtotal = order.items?.reduce((sum, item) => sum + (item.total_price || 0), 0) || 0;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div className="receipt-header" style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #333', paddingBottom: '20px' }}>
        <h1 style={{ color: '#333', margin: '0 0 10px 0' }}>📦 Warehouse Management System</h1>
        <h2 style={{ color: '#666', margin: '0', fontWeight: 'normal' }}>ORDER RECEIPT</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
        <div>
          <h3 style={{ color: '#333', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Order Information</h3>
          <p><strong>Order ID:</strong> #{order.id}</p>
          <p><strong>Date:</strong> {new Date(order.created_at).toLocaleDateString()}</p>
          <p><strong>Status:</strong> 
            <span className={`badge badge-${order.status}`} style={{ marginLeft: '10px' }}>
              {order.status.toUpperCase()}
            </span>
          </p>
          <p><strong>Created by:</strong> {order.created_by_name}</p>
        </div>
        
        <div>
          <h3 style={{ color: '#333', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Customer Information</h3>
          <p><strong>Name:</strong> {order.customer_name}</p>
          <p><strong>Email:</strong> {order.customer_email || 'N/A'}</p>
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ color: '#333', borderBottom: '1px solid #ddd', paddingBottom: '5px' }}>Order Items</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Product</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>SKU</th>
              <th style={{ padding: '12px', textAlign: 'center', border: '1px solid #ddd' }}>Qty</th>
              <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>Unit Price</th>
              <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((item, index) => (
              <tr key={index}>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                  <div>
                    <strong>{item.name}</strong>
                    {item.description && (
                      <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                        {item.description}
                      </div>
                    )}
                  </div>
                </td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{item.sku}</td>
                <td style={{ padding: '12px', textAlign: 'center', border: '1px solid #ddd' }}>{item.quantity}</td>
                <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>
                  {formatCurrency(item.unit_price, item.currency)}
                </td>
                <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd', fontWeight: 'bold' }}>
                  {formatCurrency(item.total_price, item.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ minWidth: '300px' }}>
          <div style={{ borderTop: '2px solid #333', paddingTop: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Subtotal:</span>
              <span>{formatCurrency(subtotal, primaryCurrency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Tax (10%):</span>
              <span>{formatCurrency(tax, primaryCurrency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', borderTop: '1px solid #ddd', paddingTop: '8px' }}>
              <span>Total:</span>
              <span>{formatCurrency(total, primaryCurrency)}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '40px', textAlign: 'center', borderTop: '1px solid #ddd', paddingTop: '20px' }}>
        <button 
          onClick={downloadPDF} 
          className="btn btn-primary"
          style={{ padding: '12px 30px', fontSize: '16px', marginRight: '10px' }}
        >
          📄 Download PDF
        </button>
        <button 
          onClick={() => window.close()} 
          className="btn"
          style={{ padding: '12px 30px', fontSize: '16px', background: '#6c757d', color: 'white' }}
        >
          ✕ Close
        </button>
      </div>

      <div style={{ marginTop: '30px', fontSize: '12px', color: '#666', textAlign: 'center' }}>
        <p>Thank you for your business!</p>
        <p>Generated on {new Date().toLocaleString()}</p>
      </div>

      <style jsx>{`
        @media print {
          body { margin: 0; }
          .btn { display: none !important; }
          .receipt-header { border-bottom: 2px solid #000 !important; }
        }
      `}</style>
    </div>
  );
}

export default OrderReceipt;