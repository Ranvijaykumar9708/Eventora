'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import styles from './create.module.css';

export default function CreateEventPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    categoryId: '',
    isPublished: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Convert date string to ISO format for backend
    const isoDate = new Date(formData.date).toISOString();
    
    const result = await api.createEvent({
      ...formData,
      date: isoDate,
    });

    setLoading(false);
    if (result) {
      router.push('/events');
      router.refresh();
    } else {
      alert('Failed to create event. Please make sure the backend is running and you have created a category.');
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Create New Event</h1>
      </header>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Event Title</label>
          <input required type="text" id="title" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Summer Music Festival" />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea required id="description" name="description" value={formData.description} onChange={handleChange} rows={4} placeholder="What is this event about?" />
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label htmlFor="date">Date</label>
            <input required type="date" id="date" name="date" value={formData.date} onChange={handleChange} />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="time">Time</label>
            <input required type="time" id="time" name="time" value={formData.time} onChange={handleChange} />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="venue">Venue</label>
          <input required type="text" id="venue" name="venue" value={formData.venue} onChange={handleChange} placeholder="e.g. Central Park" />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="categoryId">Category ID</label>
          <input required type="text" id="categoryId" name="categoryId" value={formData.categoryId} onChange={handleChange} placeholder="Enter a valid category UUID" />
        </div>

        <div className={styles.checkboxGroup}>
          <input type="checkbox" id="isPublished" name="isPublished" checked={formData.isPublished} onChange={handleChange} />
          <label htmlFor="isPublished">Publish immediately</label>
        </div>

        <div className={styles.actions}>
          <button type="button" onClick={() => router.back()} className={styles.cancelBtn}>Cancel</button>
          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Creating...' : 'Create Event'}
          </button>
        </div>
      </form>
    </div>
  );
}
