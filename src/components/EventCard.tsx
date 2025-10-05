import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {EventItem} from '../services/apiService';
import {observer} from 'mobx-react-lite';
import {favoritesStore} from '../stores/FavoritesStore';

type Props = {
  item: EventItem;
  onPress?: () => void;
};

const EventCardBase: React.FC<Props> = ({item, onPress}) => {
  const [imageError, setImageError] = useState(false);
  const isFavorite = favoritesStore.isFavorite(item.id);

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.imageContainer}>
        {item.imageUrl && !imageError ? (
          <Image
            source={{uri: item.imageUrl}}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>📅</Text>
          </View>
        )}
        {isFavorite && (
          <View style={styles.favoriteIndicator}>
            <Text style={styles.heartIcon}>❤️</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text numberOfLines={2} style={styles.subtitle}>
          {item.city
            ? `${item.city}${item.state ? ', ' + item.state : ''}`
            : ''}
        </Text>
        <Text style={styles.meta}>
          {item.startDate?.slice(0, 10)}
          {item.price ? ` • ${item.price}` : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    height: 160,
    width: '100%',
    backgroundColor: '#F3F4F6',
  },
  imagePlaceholder: {
    height: 160,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  heartIcon: {
    fontSize: 16,
  },
  placeholderText: {
    fontSize: 32,
    opacity: 0.5,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    color: '#6B7280',
  },
  meta: {
    marginTop: 6,
    color: '#374151',
  },
});

export default observer(EventCardBase);
