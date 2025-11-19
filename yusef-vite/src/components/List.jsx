import React from 'react';

function List({ items }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {items.map((item, index) => (
        <li key={index} style={{ padding: '5px', borderBottom: '1px solid #eee' }}>{item}</li>
      ))}
    </ul>
  );
}

export default List;