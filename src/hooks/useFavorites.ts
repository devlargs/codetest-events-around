import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorite_events';

export const useFavorites = (eventId: string) => {
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        loadFavoriteStatus();
    }, [eventId]);

    const loadFavoriteStatus = async () => {
        try {
            const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
            const favoriteIds = favorites ? JSON.parse(favorites) : [];
            setIsFavorite(favoriteIds.includes(eventId));
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
    };

    const toggleFavorite = async () => {
        try {
            const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
            const favoriteIds = favorites ? JSON.parse(favorites) : [];

            const newFavorites = isFavorite
                ? favoriteIds.filter((id: string) => id !== eventId)
                : [...favoriteIds, eventId];

            await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
            setIsFavorite(!isFavorite);
        } catch (error) {
            console.error('Error toggling favorite:', error);
        }
    };

    return { isFavorite, toggleFavorite };
};

export const getFavoriteEvents = async (): Promise<string[]> => {
    try {
        const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
        return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
        console.error('Error getting favorite events:', error);
        return [];
    }
};
