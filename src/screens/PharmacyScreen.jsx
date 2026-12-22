import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Upload,
  CheckCircle2,
  FileCheck2,
  X,
} from 'lucide-react';
import { PHARMACY_CATEGORIES, PHARMACY_PRODUCTS } from '../data/sampleData';
import { StateView } from '../components/StateView';

export function PharmacyScreen({ embedded = false }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [rxFile, setRxFile] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = PHARMACY_PRODUCTS.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const getQty = (id) => cart.find((i) => i.id === id)?.qty || 0;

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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Search + Cart Icon Button */}
      <div
        style={
          embedded
            ? { display: 'flex', alignItems: 'center', gap: 8 }
            : {
                position: 'sticky',
                top: 0,
                zIndex: 15,
                margin: '-16px -16px 0',
                padding: '12px 16px 10px',
                background: 'rgba(245, 248, 252, 0.96)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(225, 234, 243, 0.7)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }
        }
      >
        <div style={{ position: 'relative', flex: 1 }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 13,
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
            style={{
              padding: '9px 12px 9px 36px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 13,
              borderColor: 'var(--border-light)',
            }}
          />
        </div>

        <button
          type="button"
          aria-label={`Open cart (${totalItems} items)`}
          onClick={() => setShowCart(true)}
          style={{
            position: 'relative',
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: '#ffffff',
            border: '1px solid var(--border-light)',
            color: 'var(--navy-deep)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: 'var(--shadow-xs)',
          }}
        >
          <ShoppingCart size={18} />
          {totalItems > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -3,
                right: -3,
                minWidth: 18,
                height: 18,
                borderRadius: 999,
                padding: '0 4px',
                background: 'var(--navy-gradient)',
                color: '#ffffff',
                fontSize: 10,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #ffffff',
              }}
            >
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Navy Prescription Upload Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0d2b5c 0%, #133b7a 60%, #1a4f9e 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '14px 15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          color: '#ffffff',
          border: '1px solid rgba(243, 210, 137, 0.28)',
          boxShadow: '0 6px 18px rgba(19, 59, 122, 0.16)',
        }}
      >
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
            {rxFile && <FileCheck2 size={15} style={{ flexShrink: 0 }} />}
            <span>{rxFile ? 'Prescription Attached' : 'Have a Prescription?'}</span>
          </div>
          <div
            style={{
              fontSize: 11.5,
              color: 'rgba(255,255,255,0.82)',
              marginTop: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {rxFile ? rxFile : 'Upload Rx for pharmacist verification'}
          </div>
        </div>

        <label
          style={{
            cursor: 'pointer',
            flexShrink: 0,
            background: '#ffffff',
            color: 'var(--navy-deep)',
            borderRadius: 'var(--radius-pill)',
            padding: '7px 12px',
            fontSize: 12,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            whiteSpace: 'nowrap',
          }}
        >
          <Upload size={13} />
          {rxFile ? 'Change' : 'Upload Rx'}
          <input
            type="file"
            accept="image/*,.pdf"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setRxFile(f.name);
            }}
          />
        </label>
      </div>

      {/* Scrollbar-Free Category Pills */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
        {PHARMACY_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
              style={{
                flexShrink: 0,
                fontSize: 12,
                padding: '6px 13px',
                borderColor: active ? 'transparent' : 'var(--border-light)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 2-Column Studio Product Grid */}
      {filtered.length === 0 ? (
        <StateView type="empty" title="No products found" message="Try another search or category." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, alignItems: 'stretch' }}>
          {filtered.map((prod) => {
            const qty = getQty(prod.id);
            return (
              <div
                key={prod.id}
                className="card"
                style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProduct(prod)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProduct(prod);
                    }
                  }}
                  style={{
                    height: 112,
                    borderRadius: 10,
                    overflow: 'hidden',
                    background: 'var(--surface-ice)',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'center',
                      display: 'block',
                    }}
                  />
                </div>

                <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-muted)' }}>
                  {prod.category}
                </div>
                <div
                  onClick={() => setSelectedProduct(prod)}
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: 'var(--navy-deep)',
                    lineHeight: 1.25,
                    cursor: 'pointer',
                    flex: 1,
                  }}
                >
                  {prod.name}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{prod.pack}</div>

                {qty === 0 ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', borderRadius: 8, padding: '7px 8px', fontSize: 12, marginTop: 2 }}
                    onClick={() => addToCart(prod)}
                  >
                    <Plus size={13} /> ADD
                  </button>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr auto 1fr',
                      alignItems: 'center',
                      background: 'var(--navy-gradient)',
                      boxShadow: 'var(--navy-shadow-sm)',
                      color: '#ffffff',
                      borderRadius: 8,
                      height: 32,
                      marginTop: 2,
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      aria-label={`Remove one ${prod.name}`}
                      onClick={() => updateQty(prod.id, -1)}
                      style={{ color: '#ffffff', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Minus size={14} />
                    </button>
                    <span style={{ fontSize: 12.5, fontWeight: 700, padding: '0 6px' }}>{qty}</span>
                    <button
                      type="button"
                      aria-label={`Add one ${prod.name}`}
                      onClick={() => updateQty(prod.id, 1)}
                      style={{ color: '#ffffff', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div
            className="modal-panel"
            style={{ padding: 0, overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'relative', height: 200, background: '#f1f5fa' }}>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
              <button
                type="button"
                aria-label="Close product details"
                onClick={() => setSelectedProduct(null)}
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.92)',
                  color: 'var(--navy-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.16)',
                }}
              >
                <X size={17} />
              </button>
            </div>
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <span className="badge badge-neutral">{selectedProduct.category}</span>
                <span className="badge badge-neutral">{selectedProduct.pack}</span>
              </div>
              <h2 style={{ fontSize: 18, margin: 0 }}>{selectedProduct.name}</h2>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {selectedProduct.desc}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 4 }}
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                <Plus size={15} /> Add to Cart
              </button>
            </div>
          </div>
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
                <CheckCircle2 size={42} style={{ color: 'var(--navy-deep)', margin: '0 auto 10px' }} />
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {rxFile && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-highlight)',
                      color: 'var(--navy-deep)',
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <FileCheck2 size={14} style={{ flexShrink: 0 }} /> {rxFile}
                    </span>
                    <button type="button" onClick={() => setRxFile('')} aria-label="Remove prescription" style={{ color: 'var(--text-muted)' }}>
                      <X size={14} />
                    </button>
                  </div>
                )}

                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '10px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      gap: 10,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{item.pack}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '4px 7px' }}
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: 12.5, fontWeight: 700, minWidth: 16, textAlign: 'center' }}>
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '4px 7px' }}
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -item.qty)}
                        aria-label="Remove item"
                        style={{ color: 'var(--status-error-text)', marginLeft: 2 }}
                      >
                        <Trash2 size={14} />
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
                  Place Pharmacy Order ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
