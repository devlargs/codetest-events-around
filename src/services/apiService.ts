// Mock API service
// This file should be implemented by the candidate to fetch data from the mock JSON files

export type Provider = 'yelp' | 'ticketmaster' | 'foursquare';

export type EventItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  price?: string;
  isFree: boolean;
  startDate: string;
  endDate?: string;
  city?: string;
  state?: string;
  country?: string;
  address?: string;
  structuredAddress?: {
    streetNumber: string;
    streetLine: string;
    zip: string;
    city: string;
    country: string;
  };
  url?: string;
  latitude?: number;
  longitude?: number;
  provider: Provider;
};

const formatCurrencyRange = (currency?: string, min?: number, max?: number) => {
  if (!currency || typeof min !== 'number') return undefined;
  const upper = typeof max === 'number' ? max : min;
  return `${currency} ${min.toFixed(0)}-${upper.toFixed(0)}`;
};

const getYelpPriceDescription = (cost: string): string => {
  switch (cost) {
    case '$':
      return 'Inexpensive ($)';
    case '$$':
      return 'Moderate ($$)';
    case '$$$':
      return 'Expensive ($$$)';
    case '$$$$':
      return 'Very Expensive ($$$$)';
    default:
      return cost;
  }
};

const mapFromYelp = (json: any): EventItem[] => {
  const events: any[] = json?.events || [];
  return events.map(e => ({
    id: e.id,
    title: e.name,
    description: e.description ?? '',
    category: e.category ?? 'Other',
    imageUrl: e.image_url,
    price: e.cost ? getYelpPriceDescription(e.cost) : undefined,
    isFree: Boolean(e.is_free),
    startDate: e.time_start,
    endDate: e.time_end,
    city: e.location?.city,
    state: e.location?.state,
    country: e.location?.country,
    address: Array.isArray(e.location?.display_address) ? e.location.display_address.join(', ') : e.location?.address1,
    url: e.event_site_url,
    provider: 'yelp',
  }));
};

const mapFromTicketmaster = (json: any): EventItem[] => {
  const events: any[] = json?._embedded?.events || [];
  return events.map(e => {
    const venue = e?._embedded?.venues?.[0];
    const priceRange = e?.priceRanges?.[0];
    const lat = venue?.location?.latitude ? parseFloat(venue.location.latitude) : undefined;
    const lng = venue?.location?.longitude ? parseFloat(venue.location.longitude) : undefined;
    return {
      id: e.id,
      title: e.name,
      description: e.info ?? '',
      category: e.classifications?.[0]?.segment?.name ?? 'Other',
      imageUrl: e.images?.[0]?.url,
      price: formatCurrencyRange(priceRange?.currency, priceRange?.min, priceRange?.max),
      isFree: false,
      startDate: e.dates?.start?.dateTime ?? e.dates?.start?.localDate,
      endDate: e.dates?.end?.dateTime,
      city: venue?.city?.name,
      state: venue?.state?.stateCode ?? venue?.state?.name,
      country: venue?.country?.countryCode ?? venue?.country?.name,
      address: venue?.address?.line1,
      url: e.url,
      latitude: lat,
      longitude: lng,
      provider: 'ticketmaster',
    } as EventItem;
  });
};

const mapFromFoursquare = (json: any): EventItem[] => {
  const results: any[] = json?.results || [];
  return results.map(r => {
    let imageUrl: string | undefined;
    if (r.photos?.[0]) {
      const photo = r.photos[0];
      const size = photo.width && photo.height ? 'original' : '300x300';
      imageUrl = `${photo.prefix}${size}${photo.suffix}`;
    }

    return {
      id: r.fsq_id,
      title: r.name,
      description: r.description ?? '',
      category: r.categories?.[0]?.name ?? 'Other',
      imageUrl,
      price: typeof r.price === 'number' ? `$${r.price}` : undefined,
      isFree: false,
      startDate: r.event_date,
      endDate: r.event_end_date,
      city: r.location?.locality,
      state: r.location?.region,
      country: r.location?.country,
      address: r.location?.formatted_address ?? r.location?.address,
      url: r.venue_url,
      latitude: r.geocodes?.main?.latitude,
      longitude: r.geocodes?.main?.longitude,
      provider: 'foursquare',
    };
  });
};

export const getEvents = async (): Promise<{ events: EventItem[] }> => {
  const [yelp, ticketmaster, foursquare] = await Promise.all([
    import('../../mock-data/yelp.json'),
    import('../../mock-data/ticketmaster.json'),
    import('../../mock-data/foursquare.json'),
  ]);

  const all: EventItem[] = [
    ...mapFromYelp(yelp.default || yelp),
    ...mapFromTicketmaster(ticketmaster.default || ticketmaster),
    ...mapFromFoursquare(foursquare.default || foursquare),
  ];

  const unique = new Map<string, EventItem>();
  for (const e of all) {
    const key = e.id;
    if (!unique.has(key)) unique.set(key, e);
  }
  return { events: Array.from(unique.values()) };
};
