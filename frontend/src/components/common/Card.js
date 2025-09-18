import React from 'react';

export function Card({ title, children, footer }) {
  return (
    <div className="card">
      {title ? <div className="card-header"><h3>{title}</h3></div> : null}
      <div className="card-body">{children}</div>
      {footer ? <div className="card-footer">{footer}</div> : null}
    </div>
  );
}


