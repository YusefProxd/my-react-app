import React from 'react';

function Footer({ text }) {
  return (
    <footer style={{ textAlign: 'center', padding: '10px', backgroundColor: '#333', color: 'white', marginTop: 'auto' }}>
      {text}
    </footer>
  );
}

export default Footer;