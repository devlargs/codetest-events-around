import { makeAutoObservable, runInAction } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'favorite_events';

export class FavoritesStore {
    favoriteIds: Set<string> = new Set();
    ready = false;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        this.hydrate();
    }

    get list(): string[] {
        return Array.from(this.favoriteIds);
    }

    isFavorite(eventId: string): boolean {
        return this.favoriteIds.has(eventId);
    }

    async hydrate() {
        try {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            const ids: string[] = raw ? JSON.parse(raw) : [];
            runInAction(() => {
                this.favoriteIds = new Set(ids);
                this.ready = true;
            });
        } catch (_) {
            runInAction(() => {
                this.favoriteIds = new Set();
                this.ready = true;
            });
        }
    }

    async toggle(eventId: string) {
        if (this.favoriteIds.has(eventId)) {
            this.favoriteIds.delete(eventId);
        } else {
            this.favoriteIds.add(eventId);
        }
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(this.list));
    }
}

export const favoritesStore = new FavoritesStore();


