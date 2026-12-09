export const origin = [56.125364, 38.142092];
export const originName = 'НИИ «Геодезия»';
export const originAddress = 'Красноармейск, проспект Испытателей, 14';
const [latitude, longitude] = origin;
const point = `${longitude},${latitude}`;
export const pickupMapUrl = `https://yandex.ru/map-widget/v1/?ll=${point}&pt=${point},pm2rdm&z=17`;
export const pickupLink = `https://yandex.ru/maps/?ll=${point}&pt=${point},pm2rdm&z=17`;

export const basePrice = 250;
export const pricePerKm = 25;

export function parseCoordinates(lat, lon) {
  if (!lat.trim() || !lon.trim()) return null;
  const point = [Number(lat.replace(',', '.')), Number(lon.replace(',', '.'))];
  return point.every(
    (coordinate, index) =>
      Number.isFinite(coordinate) && Math.abs(coordinate) <= (index === 0 ? 90 : 180),
  )
    ? point
    : null;
}

export function parseCoordinatePair(text) {
  const pair = text
    .trim()
    .match(/^([+-]?\d+(?:[.,]\d+)?)\s*(?:[,;]\s*|\s+)([+-]?\d+(?:[.,]\d+)?)$/);
  return pair ? parseCoordinates(pair[1], pair[2]) : null;
}

export function estimateDelivery(destination) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDelta = radians(destination[0] - origin[0]);
  const longitudeDelta = radians(destination[1] - origin[1]);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(radians(origin[0])) *
      Math.cos(radians(destination[0])) *
      Math.sin(longitudeDelta / 2) ** 2;
  const distance = 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, haversine)));
  return { distance, price: basePrice + Math.ceil(distance) * pricePerKm };
}
