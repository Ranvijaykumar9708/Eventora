import { Plus, Edit2, Trash2, MoreVertical } from 'lucide-react';
import Link from 'next/link';
import styles from './events.module.css';
import { api } from '@/lib/api';

export default async function EventsPage() {
  const events = await api.getEvents();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Events</h1>
        <Link href="/events/create" className={styles.createBtn}>
          <Plus size={20} />
          Create Event
        </Link>
      </header>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Venue</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>
                  No events found. Start by creating one!
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id}>
                  <td>{event.title}</td>
                  <td>{new Date(event.date).toLocaleDateString()}</td>
                  <td>{event.venue}</td>
                  <td>
                    <span className={`${styles.status} ${event.isPublished ? styles.statusPublished : styles.statusDraft}`}>
                      {event.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.iconBtn}><Edit2 size={16} /></button>
                      <button className={styles.iconBtn}><Trash2 size={16} /></button>
                      <button className={styles.iconBtn}><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
