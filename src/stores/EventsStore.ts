import { makeAutoObservable, runInAction } from 'mobx';
import { EventItem, getEvents } from '../services/apiService';

export class EventsStore {
    events: EventItem[] = [];
    loading = false;
    error: string | null = null;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    get sections() {
        const groups: Record<string, EventItem[]> = {};
        for (const e of this.events) {
            const key = e.category || 'Other';
            if (!groups[key]) groups[key] = [];
            groups[key].push(e);
        }
        return Object.keys(groups)
            .sort()
            .map(k => ({ title: k, data: groups[k] }));
    }

    async load() {
        this.loading = true;
        this.error = null;
        try {
            const { events } = await getEvents();
            runInAction(() => {
                this.events = events;
            });
        } catch (e) {
            runInAction(() => {
                this.error = 'Failed to load events';
            });
        } finally {
            runInAction(() => {
                this.loading = false;
            });
        }
    }
}

export const eventsStore = new EventsStore();

