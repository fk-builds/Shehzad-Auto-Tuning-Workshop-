const DETAILS_FIELDS = 'id,displayName,googleMapsUri,rating,userRatingCount,reviews';
const SEARCH_FIELDS = 'places.id,places.displayName,places.googleMapsUri,places.rating,places.userRatingCount,places.reviews';
const WORKSHOP_QUERY = 'Shehzad Auto Tuning Workshop, Tool Plaza, Peshawar Ring Road, Hayatabad, Peshawar';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey) {
    return res.status(503).json({ error: 'Google reviews sync is not configured yet.' });
  }

  try {
    const detailsRequest = Boolean(placeId);
    const url = detailsRequest
      ? 'https://places.googleapis.com/v1/places/' + encodeURIComponent(placeId)
      : 'https://places.googleapis.com/v1/places:searchText';
    const response = await fetch(url, {
      method: detailsRequest ? 'GET' : 'POST',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': detailsRequest ? DETAILS_FIELDS : SEARCH_FIELDS,
        ...(detailsRequest ? {} : { 'Content-Type': 'application/json' }),
      },
      ...(detailsRequest ? {} : { body: JSON.stringify({ textQuery: WORKSHOP_QUERY, maxResultCount: 1 }) }),
    });
    if (!response.ok) {
      console.error('Google Places API returned status', response.status);
      return res.status(502).json({ error: 'Unable to retrieve Google reviews right now.' });
    }

    const payload = await response.json();
    const place = detailsRequest ? payload : (Array.isArray(payload.places) ? payload.places[0] : null);
    const placeName = place && place.displayName && place.displayName.text || '';
    if (!place || (!placeId && !placeName.toLowerCase().includes('shehzad auto'))) {
      console.error('Google Places search did not resolve the workshop listing.');
      return res.status(502).json({ error: 'Unable to resolve the workshop Google listing.' });
    }

    const reviews = (Array.isArray(place.reviews) ? place.reviews : [])
      .filter((review) => review && review.text && review.text.text && review.authorAttribution)
      .map((review) => ({
        name: review.authorAttribution.displayName || 'Google customer',
        quote: review.text.text,
        rating: Number(review.rating) || 0,
        source_url: review.authorAttribution.uri || place.googleMapsUri,
        source_label: 'Google Maps review ↗',
        publish_time: review.publishTime || '',
      }));

    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=900, stale-while-revalidate=1800');
    return res.status(200).json({ reviews, rating: place.rating || null, reviewCount: place.userRatingCount || null });
  } catch (error) {
    console.error('Google Places review fetch failed:', error && error.name ? error.name : 'unknown');
    return res.status(502).json({ error: 'Unable to retrieve Google reviews right now.' });
  }
}
