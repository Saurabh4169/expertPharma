import React from 'react';

export function BottomNav({ tabs, activeIndex, onSelect }) {
  return (
    <div className="bottom-nav-wrap">
      <nav className="bottom-nav" aria-label="Mobile Navigation">
        <div
          aria-hidden="true"
          className="bottom-nav-indicator"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {tabs.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              title={item.label}
              className={`bottom-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <Icon size={19} strokeWidth={isActive ? 2.3 : 1.9} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
