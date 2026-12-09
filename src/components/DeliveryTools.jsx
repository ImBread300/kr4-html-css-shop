import { useEffect, useRef, useState } from 'react';
import {
  basePrice,
  estimateDelivery,
  originAddress,
  originName,
  parseCoordinatePair,
  parseCoordinates,
  pickupLink,
  pickupMapUrl,
  pricePerKm,
} from '../delivery';
import { formatPrice } from '../productUtils';
import YandexDestinationMap from './YandexDestinationMap';

const apiKey = import.meta.env.VITE_YANDEX_MAPS_API_KEY?.trim();
const distanceFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });

export function DeliveryCalculator({ onDestinationChange } = {}) {
  const dialog = useRef(null);
  const locationRequest = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [locating, setLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState('');
  const destination = parseCoordinates(latitude, longitude);
  const estimate = destination && estimateDelivery(destination);
  const invalid = latitude.trim() && longitude.trim() && !destination;

  useEffect(() => {
    onDestinationChange?.(parseCoordinates(latitude, longitude));
  }, [latitude, longitude, onDestinationChange]);

  function cancelLocationRequest() {
    locationRequest.current += 1;
    setLocating(false);
    setLocationMessage('');
  }

  function chooseMapPoint(point) {
    cancelLocationRequest();
    const [lat, lon] = point.map((value) => value.toFixed(6));
    setLatitude(lat);
    setLongitude(lon);
  }

  function useCurrentLocation() {
    if (!window.isSecureContext || !navigator.geolocation) {
      setLocationMessage('Геолокация недоступна. Выберите точку на карте или введите координаты.');
      return;
    }

    const request = ++locationRequest.current;
    setLocating(true);
    setLocationMessage('Определяем местоположение…');

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (request !== locationRequest.current) return;
        chooseMapPoint([coords.latitude, coords.longitude]);
      },
      (error) => {
        if (request !== locationRequest.current) return;
        setLocating(false);
        setLocationMessage(
          error.code === 1
            ? 'Доступ к местоположению не разрешён. Выберите точку на карте или введите координаты.'
            : 'Не удалось определить местоположение. Повторите попытку или введите координаты.',
        );
      },
      { timeout: 10000 },
    );
  }

  function pasteMapPoint(event) {
    const point = parseCoordinatePair(event.clipboardData.getData('text'));
    if (!point) return;
    event.preventDefault();
    chooseMapPoint(point);
  }

  return (
    <section className="section" aria-labelledby="delivery-calculator-title">
      <h2 id="delivery-calculator-title">Калькулятор доставки</h2>
      <p>
        Оценка от Красноармейска по прямой: {formatPrice(basePrice)} +{' '}
        {formatPrice(pricePerKm)} за каждый начатый километр.
      </p>
      <button
        type="button"
        className="button button--primary"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current.showModal();
          setIsOpen(true);
        }}
      >
        Рассчитать доставку
      </button>
      {estimate && <DeliveryEstimate estimate={estimate} />}
      <dialog
        ref={dialog}
        className="order-dialog delivery-dialog"
        aria-labelledby="delivery-dialog-title"
        onClose={() => {
          setIsOpen(false);
          cancelLocationRequest();
        }}
      >
        <div className="order-dialog__header">
          <h2 id="delivery-dialog-title">Выберите точку доставки</h2>
          <button
            type="button"
            className="button button--secondary order-dialog__close"
            aria-label="Закрыть калькулятор доставки"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
        </div>
        <div className="delivery-dialog__result" role="status">
          {invalid ? (
            <p>Введите широту от −90 до 90 и долготу от −180 до 180.</p>
          ) : estimate ? (
            <DeliveryEstimate estimate={estimate} />
          ) : (
            <p>Стоимость появится после выбора точки.</p>
          )}
        </div>
        <p>
          <button
            type="button"
            className="button button--secondary"
            onClick={useCurrentLocation}
            disabled={locating}
          >
            Моё местоположение
          </button>
        </p>
        <div role="status">{locationMessage}</div>
        {isOpen && apiKey && (
          <>
            <p>
              Введите название места, организации или адрес в поиске карты и выберите нужный
              результат.
            </p>
            <YandexDestinationMap
              apiKey={apiKey}
              destination={destination}
              onPick={chooseMapPoint}
            />
          </>
        )}
        {!apiKey && (
          <form
            className="delivery-calculator__coordinates"
            action="https://yandex.ru/maps/"
            method="get"
            target="_blank"
            rel="noopener noreferrer"
          >
            <label>
              Название места или адрес
              <input
                className="order-form__input"
                type="search"
                name="text"
                placeholder="Например, вокзал Пушкино"
                required
              />
            </label>
            <button type="submit" className="button button--secondary">
              Найти в Яндекс Картах
            </button>
          </form>
        )}
        <p>
          <a href={pickupLink} target="_blank" rel="noopener noreferrer">
            Открыть Яндекс Карты
          </a>
          . Чтобы перенести выбранную там точку, скопируйте её координаты и вставьте пару целиком в
          поле «Широта».
        </p>
        <div className="delivery-calculator__coordinates">
          <label>
            Широта
            <input
              className="order-form__input"
              value={latitude}
              inputMode="decimal"
              onChange={(event) => {
                cancelLocationRequest();
                setLatitude(event.target.value);
              }}
              onPaste={pasteMapPoint}
              placeholder="55.7558"
            />
          </label>
          <label>
            Долгота
            <input
              className="order-form__input"
              value={longitude}
              inputMode="decimal"
              onChange={(event) => {
                cancelLocationRequest();
                setLongitude(event.target.value);
              }}
              placeholder="37.6173"
            />
          </label>
        </div>
      </dialog>
    </section>
  );
}

function DeliveryEstimate({ estimate }) {
  return (
    <p>
      По прямой: {distanceFormat.format(estimate.distance)} км.{' '}
      <strong>Доставка: {formatPrice(estimate.price)}</strong>
    </p>
  );
}

export function PickupMap({ showAddress = true }) {
  return (
    <section className="section" aria-labelledby="pickup-title">
      <h2 id="pickup-title">Точка на карте</h2>
      {showAddress && (
        <p>
          {originName}, {originAddress}.
        </p>
      )}
      <iframe
        className="delivery-map"
        src={pickupMapUrl}
        loading="lazy"
        title="НИИ «Геодезия» в Красноармейске на Яндекс Картах"
      />
      <p>
        <a href={pickupLink} target="_blank" rel="noopener noreferrer">
          Открыть точку в Яндекс Картах
        </a>
      </p>
    </section>
  );
}
