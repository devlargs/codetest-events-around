import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            home: {
                title: 'Events Around',
                subtitle: 'What\'s happening around?',
                loading: 'Loading events...',
                error: 'Failed to load events',
                noEvents: 'No events found',
            },
            event: {
                details: 'Event Details',
                addToFavorites: 'Add to Favorites',
                removeFromFavorites: 'Remove from Favorites',
                openEvent: 'Open Event',
                category: 'Category',
                location: 'Location',
                price: 'Price',
                free: 'Free',
                date: 'Date',
                description: 'Description',
            },
            common: {
                loading: 'Loading...',
                error: 'Error',
                success: 'Success',
                cancel: 'Cancel',
                ok: 'OK',
                retry: 'Retry',
            },
        },
    },
    es: {
        translation: {
            home: {
                title: 'Eventos Cerca',
                subtitle: '¿Qué está pasando cerca?',
                loading: 'Cargando eventos...',
                error: 'Error al cargar eventos',
                noEvents: 'No se encontraron eventos',
            },
            event: {
                details: 'Detalles del Evento',
                addToFavorites: 'Agregar a Favoritos',
                removeFromFavorites: 'Quitar de Favoritos',
                openEvent: 'Abrir Evento',
                category: 'Categoría',
                location: 'Ubicación',
                price: 'Precio',
                free: 'Gratis',
                date: 'Fecha',
                description: 'Descripción',
            },
            common: {
                loading: 'Cargando...',
                error: 'Error',
                success: 'Éxito',
                cancel: 'Cancelar',
                ok: 'OK',
                retry: 'Reintentar',
            },
        },
    },
    fr: {
        translation: {
            home: {
                title: 'Événements Autour',
                subtitle: 'Que se passe-t-il autour ?',
                loading: 'Chargement des événements...',
                error: 'Échec du chargement des événements',
                noEvents: 'Aucun événement trouvé',
            },
            event: {
                details: 'Détails de l\'Événement',
                addToFavorites: 'Ajouter aux Favoris',
                removeFromFavorites: 'Retirer des Favoris',
                openEvent: 'Ouvrir l\'Événement',
                category: 'Catégorie',
                location: 'Emplacement',
                price: 'Prix',
                free: 'Gratuit',
                date: 'Date',
                description: 'Description',
            },
            common: {
                loading: 'Chargement...',
                error: 'Erreur',
                success: 'Succès',
                cancel: 'Annuler',
                ok: 'OK',
                retry: 'Réessayer',
            },
        },
    },
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
