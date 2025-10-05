export interface AddressLocation {
    streetNumber: string;
    streetLine: string;
    zip: string;
    city: string;
    country: string;
}

export interface LocationCoordinates {
    latitude: number;
    longitude: number;
}

export interface LocationQuery {
    coordinates?: LocationCoordinates;
    zipCode?: string;
    city?: string;
    address?: string;
}

export class LocationService {
    static parseAddress(address: string): AddressLocation | null {
        const parts = address.split(',').map(part => part.trim());
        if (parts.length < 3) return null;

        const country = parts[parts.length - 1];
        const city = parts[parts.length - 2];
        const zipMatch = city.match(/\b\d{5}(-\d{4})?\b/);
        const zip = zipMatch ? zipMatch[0] : '';
        const cityName = zipMatch ? city.replace(zipMatch[0], '').trim() : city;

        const streetParts = parts.slice(0, -2);
        const streetLine = streetParts.join(' ');
        const streetNumber = streetParts[0]?.match(/\d+/)?.[0] || '';

        return {
            streetNumber,
            streetLine,
            zip,
            city: cityName,
            country
        };
    }

    static createLocationQuery(
        location: AddressLocation | string | LocationCoordinates,
        preferredFormat: 'coordinates' | 'zip' | 'city' = 'coordinates'
    ): LocationQuery {
        if (typeof location === 'string') {
            const parsed = this.parseAddress(location);
            if (!parsed) {
                return { address: location };
            }
            return this.createLocationQuery(parsed, preferredFormat);
        }

        if ('latitude' in location && 'longitude' in location) {
            return { coordinates: location };
        }

        const addr = location as AddressLocation;

        switch (preferredFormat) {
            case 'coordinates':
                return {
                    coordinates: this.geocodeAddress(addr),
                    address: `${addr.streetNumber} ${addr.streetLine}, ${addr.city}, ${addr.country}`
                };
            case 'zip':
                return {
                    zipCode: addr.zip,
                    city: addr.city,
                    address: `${addr.streetNumber} ${addr.streetLine}, ${addr.city}, ${addr.country}`
                };
            case 'city':
                return {
                    city: addr.city,
                    address: `${addr.streetNumber} ${addr.streetLine}, ${addr.city}, ${addr.country}`
                };
            default:
                return { address: `${addr.streetNumber} ${addr.streetLine}, ${addr.city}, ${addr.country}` };
        }
    }

    static geocodeAddress(address: AddressLocation): LocationCoordinates | undefined {
        return {
            latitude: 40.7128,
            longitude: -74.0060
        };
    }

    static formatForAPI(
        location: AddressLocation | string | LocationCoordinates,
        apiType: 'yelp' | 'ticketmaster' | 'foursquare'
    ): any {
        const query = this.createLocationQuery(location);

        switch (apiType) {
            case 'yelp':
                if (query.coordinates) {
                    return {
                        latitude: query.coordinates.latitude,
                        longitude: query.coordinates.longitude
                    };
                }
                if (query.zipCode) {
                    return { location: query.zipCode };
                }
                return { location: query.city || query.address };

            case 'ticketmaster':
                if (query.coordinates) {
                    return {
                        geoPoint: `${query.coordinates.latitude},${query.coordinates.longitude}`
                    };
                }
                if (query.zipCode) {
                    return { postalCode: query.zipCode };
                }
                return { city: query.city || query.address };

            case 'foursquare':
                if (query.coordinates) {
                    return {
                        ll: `${query.coordinates.latitude},${query.coordinates.longitude}`
                    };
                }
                if (query.zipCode) {
                    return { near: query.zipCode };
                }
                return { near: query.city || query.address };

            default:
                return query;
        }
    }
}
