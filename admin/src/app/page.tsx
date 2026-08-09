import { Users, Calendar, Ticket, CheckCircle } from 'lucide-react';
import styles from './page.module.css';
import { api } from '@/lib/api';

export default async function Dashboard() {
  const data = await api.getDashboardStats();

  const stats = [
    { name: 'Total Categories', value: data.categories.toString(), icon: Users, color: '#3b82f6' },
    { name: 'Total Events', value: data.events.toString(), icon: Calendar, color: '#8b5cf6' },
    { name: 'Total Registrations', value: data.registrations.toString(), icon: Ticket, color: '#ec4899' },
    { name: 'Verified Tickets', value: data.verified.toString(), icon: CheckCircle, color: '#10b981' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard Overview</h1>
      </header>

      <div className={styles.grid}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <span>{stat.name}</span>
                <Icon size={20} color={stat.color} />
              </div>
              <div className={styles.cardValue}>{stat.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
