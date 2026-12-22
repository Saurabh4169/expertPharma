import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Upload,
  CheckCircle2,
  Pill,
  X,
} from 'lucide-react';
import { PHARMACY_CATEGORIES, PHARMACY_PRODUCTS } from '../data/sampleData';
import { StateView } from '../components/StateView';

export function PharmacyScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [rxFile, setRxFile] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = PHARMACY_PRODUCTS.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const addToCart = (product) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header + Cart Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div>
          <h1 style={{ fontSize: 21, marginBottom: 2 }}>Retail Pharmacy</h1>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            OTC medicines, supplements &amp; prescription upload
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setShowCart(true)}
          style={{ position: 'relative' }}
        >
          <ShoppingCart size={15} />
          <span>Cart ({totalItems})</span>
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search medicines & wellness..."
          style={{ paddingLeft: 38, borderRadius: 'var(--radius-pill)' }}
        />
      </div>

      {/* Prescription Upload Banner */}
      <div
        className="card-highlight"
        style={{
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--green-deep)' }}>
            Have a Prescription?
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            {rxFile ? `Attached: ${rxFile}` : 'Upload Rx for pharmacist verification'}
          </div>
        </div>
        <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
          <Upload size={14} /> Upload Rx
          <input
            type="file"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setRxFile(f.name);
            }}
          />
        </label>
      </div>

      {/* Categories */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
        {PHARMACY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline'}`}
            style={{ flexShrink: 0 }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2-Column Product Grid */}
      {filtered.length === 0 ? (
        <StateView type="empty" title="No products found" message="Try another search or category." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {filtered.map((prod) => (
            <div key={prod.id} className="card" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div
                style={{
                  height: 82,
                  borderRadius: 12,
                  background: 'var(--bg-highlight)',
                  color: 'var(--green-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Pill size={30} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--green-deep)', lineHeight: 1.25 }}>
                {prod.name}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{prod.pack}</div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginTop: 'auto', width: '100%' }}
                onClick={() => addToCart(prod)}
              >
                <Plus size={14} /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div className="modal-backdrop" onClick={() => setShowCart(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: 18 }}>Your Pharmacy Cart</h2>
              <button type="button" onClick={() => setShowCart(false)} aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            {orderPlaced ? (
              <div style={{ textAlign: 'center', padding: '24px 12px' }}>
                <CheckCircle2 size={40} style={{ color: 'var(--green-deep)', margin: '0 auto 10px' }} />
                <h3 style={{ fontSize: 17, marginBottom: 6 }}>Order Request Submitted</h3>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 16 }}>
                  Your pharmacy order {rxFile ? `with ${rxFile} ` : ''}has been received for fulfillment.
                </p>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowCart(false)}>
                  Done
                </button>
              </div>
            ) : cart.length === 0 ? (
              <StateView type="empty" title="Cart is empty" message="Add OTC items from the catalog." />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      gap: 10,
                    }}
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.pack}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '4px 8px' }}
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: 13, fontWeight: 600, minWidth: 18, textAlign: 'center' }}>
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '4px 8px' }}
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -item.qty)}
                        aria-label="Remove item"
                        style={{ color: 'var(--status-error-text)', marginLeft: 4 }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: 6 }}
                  onClick={() => {
                    setCart([]);
                    setOrderPlaced(true);
                  }}
                >
                  Place Pharmacy Order ({totalItems} items)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
