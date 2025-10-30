// pages/index.tsx
import Link from 'next/link';
import React from 'react';

const HomePage = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Welcome to Artisan Portal</h1>
      <p>Manage and view artisan profiles easily.</p>

      <div style={{ marginTop: '1.5rem' }}>
        <Link href="/artisan">
          <button style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            View Artisans
          </button>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
