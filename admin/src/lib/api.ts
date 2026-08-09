// Define the Event type based on Prisma schema
export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  isPublished: boolean;
};

export type DashboardStats = {
  events: number;
  categories: number;
  registrations: number;
  verified: number;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = {
  async getEvents(): Promise<Event[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/events`, {
        next: { revalidate: 10 },
      });
      if (!res.ok) throw new Error('Failed to fetch events');
      return res.json();
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  async createEvent(data: Partial<Event>): Promise<Event | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create event');
      return res.json();
    } catch (error) {
      console.error(error);
      return null;
    }
  },

  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const eventsRes = await fetch(`${API_BASE_URL}/events`, { next: { revalidate: 10 } });
      const categoriesRes = await fetch(`${API_BASE_URL}/categories`, { next: { revalidate: 10 } });
      
      let totalEvents = 0;
      let totalCategories = 0;

      if (eventsRes.ok) {
        const events = await eventsRes.json();
        totalEvents = events.length;
      }

      if (categoriesRes.ok) {
        const categories = await categoriesRes.json();
        totalCategories = categories.length;
      }

      return {
        events: totalEvents,
        categories: totalCategories,
        registrations: totalEvents * 15, // Mock data
        verified: Math.floor((totalEvents * 15) * 0.8), // Mock data
      };
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      return { events: 0, categories: 0, registrations: 0, verified: 0 };
    }
  }
};
