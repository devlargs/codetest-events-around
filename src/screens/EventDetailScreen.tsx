import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import {EventItem} from '../services/apiService';
import EventMap from '../components/EventMap';
import {favoritesStore} from '../stores/FavoritesStore';
import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';

type Params = {
  EventDetail: {event: EventItem};
};

const EventDetailScreenBase = () => {
  const route = useRoute<RouteProp<Params, 'EventDetail'>>();
  const event = route.params.event;
  const [imageError, setImageError] = useState(false);
  const isFavorite = favoritesStore.isFavorite(event.id);
  const {t} = useTranslation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {event.imageUrl && !imageError ? (
        <Image
          source={{uri: event.imageUrl}}
          style={styles.image}
          onError={() => setImageError(true)}
        />
      ) : event.imageUrl ? (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>📅</Text>
        </View>
      ) : null}
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.meta}>
        {event.category}
        {event.city ? ` • ${event.city}` : ''}
      </Text>
      {event.description ? (
        <Text style={styles.desc}>{event.description}</Text>
      ) : null}
      {event.address ? (
        <Text style={styles.address}>{event.address}</Text>
      ) : null}

      <EventMap event={event} />

      <View style={styles.actionButtons}>
        <TouchableOpacity
          onPress={() => favoritesStore.toggle(event.id)}
          style={[
            styles.button,
            isFavorite ? styles.favoriteActive : styles.favoriteButton,
          ]}>
          <Text style={styles.buttonText}>
            {isFavorite
              ? `❤️ ${t('event.removeFromFavorites')}`
              : `🤍 ${t('event.addToFavorites')}`}
          </Text>
        </TouchableOpacity>
      </View>

      {event.url ? (
        <TouchableOpacity
          onPress={() => Linking.openURL(event.url)}
          style={styles.cta}>
          <Text style={styles.ctaText}>{t('event.openEvent')}</Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFFFFF'},
  content: {padding: 16, paddingBottom: 32},
  image: {height: 220, borderRadius: 12, marginBottom: 12},
  imagePlaceholder: {
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 48,
    opacity: 0.5,
  },
  title: {fontSize: 22, fontWeight: '700', color: '#111827'},
  meta: {marginTop: 8, color: '#6B7280'},
  desc: {marginTop: 12, color: '#374151', lineHeight: 20},
  address: {marginTop: 12, color: '#374151'},
  actionButtons: {
    marginVertical: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  favoriteButton: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  favoriteActive: {
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
  },
  buttonText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 14,
  },
  cta: {
    marginTop: 16,
    backgroundColor: '#111827',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  ctaText: {color: '#FFFFFF', fontWeight: '600'},
});

export default observer(EventDetailScreenBase);
