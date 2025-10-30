'use client';
import { useState } from 'react';
import { addArtisan } from '../../lib/artisanService';

export default function CreateArtisanPage() {
  const [formData, setFormData] = useState({
    name: '',
    craft: '',
    description: '',
    rating: '',
    reviews: '',
    city: '',
    state: '',
    specialization: '',
    image_url: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Convert rating and reviews to numbers, specialization to array
    const artisan = {
      ...formData,
      rating: parseFloat(formData.rating) || 0,
      reviews: parseInt(formData.reviews) || 0,
      specialization: formData.specialization.split(',').map(s => s.trim()),
    };

    await addArtisan(artisan);
    alert('Artisan added!');
    setFormData({
      name: '',
      craft: '',
      description: '',
      rating: '',
      reviews: '',
      city: '',
      state: '',
      specialization: '',
      image_url: '',
    });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Add New Artisan</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '500px' }}>
        <label>Name:</label>
        <input name="name" value={formData.name} onChange={handleChange} required />

        <label>Craft:</label>
        <input name="craft" value={formData.craft} onChange={handleChange} required />

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange} />

        <label>Rating:</label>
        <input name="rating" value={formData.rating} onChange={handleChange} />

        <label>Reviews:</label>
        <input name="reviews" value={formData.reviews} onChange={handleChange} />

        <label>City:</label>
        <input name="city" value={formData.city} onChange={handleChange} />

        <label>State:</label>
        <input name="state" value={formData.state} onChange={handleChange} />

        <label>Specialization (comma-separated):</label>
        <input name="specialization" value={formData.specialization} onChange={handleChange} />

        <label>Image URL:</label>
        <input name="image_url" value={formData.image_url} onChange={handleChange} />

        <button type="submit" style={{ marginTop: '1rem' }}>Add Artisan</button>
      </form>
    </div>
  );
}
