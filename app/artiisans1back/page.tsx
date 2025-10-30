'use client';
import { useEffect, useState } from 'react';
import { getAllArtisans, getPublicUrl } from '../../lib/artisanService';

export default function ArtisansPage() {
  const [artisans, setArtisans] = useState<any[]>([]);

  useEffect(() => {
    async function fetchArtisans() {
      const data = await getAllArtisans();
      setArtisans(data);
    }
    fetchArtisans();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>All Artisans</h1>
      {artisans.length === 0 && <p>No artisans found.</p>}
      {artisans.map((a) => (
        <div key={a.id} style={{ border: '1px solid gray', margin: '10px', padding: '10px', borderRadius: '8px' }}>
          <h2>{a.name}</h2>
          <p><strong>Craft:</strong> {a.craft}</p>
          <p><strong>Description:</strong> {a.description}</p>
          <p><strong>Rating:</strong> {a.rating} ⭐ ({a.reviews} reviews)</p>
          <p><strong>Location:</strong> {a.city}, {a.state}</p>
          <p><strong>Specialization:</strong> {a.specialization?.join(', ')}</p>
          {a.image_url && <img src={getPublicUrl(a.image_url)} alt={a.name} width={150} />}
        </div>
      ))}
    </div>
  );
}
