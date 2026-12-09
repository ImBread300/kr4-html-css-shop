import { useEffect, useRef, useState } from 'react';
import { origin, originName } from '../delivery';

let apiPromise;

function loadYandexMaps(apiKey) {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => fail(), 12000);
    function fail() {
      window.clearTimeout(timeout);
      script.remove();
      reject(new Error('Яндекс Карты недоступны'));
    }

    script.src = `https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.onerror = fail;
    script.onload = () => {
      if (!window.ymaps) return fail();
      window.ymaps.ready(() => {
        window.clearTimeout(timeout);
        resolve(window.ymaps);
      }, fail);
    };
    document.head.append(script);
  }).catch((error) => {
    apiPromise = undefined;
    throw error;
  });
  return apiPromise;
}

export default function YandexDestinationMap({ apiKey, destination, onPick }) {
  const container = useRef(null);
  const pick = useRef(onPick);
  const point = useRef(destination);
  const [status, setStatus] = useState('loading');
  const [mapData, setMapData] = useState(null);

  useEffect(() => {
    pick.current = onPick;
    point.current = destination;
  }, [destination, onPick]);

  useEffect(() => {
    let active = true;
    let map;
    loadYandexMaps(apiKey)
      .then((api) => {
        if (!active) return;
        map = new api.Map(
          container.current,
          {
            center: point.current ?? origin,
            zoom: 12,
            controls: ['zoomControl', 'searchControl'],
          },
          { searchControlProvider: 'yandex#search' },
        );
        map.behaviors.disable('scrollZoom');
        map.geoObjects.add(new api.Placemark(origin, { hintContent: originName }));
        const marker = new api.Placemark(
          origin,
          { hintContent: 'Точка доставки' },
          {
            preset: 'islands#redIcon',
            visible: false,
          },
        );
        map.geoObjects.add(marker);
        function selectPoint(coordinates) {
          if (
            Array.isArray(coordinates) &&
            coordinates.length === 2 &&
            coordinates.every(Number.isFinite)
          ) {
            pick.current(coordinates);
          }
        }

        map.events.add('click', (event) => selectPoint(event.get('coords')));
        const search = map.controls.get('searchControl');
        search.events.add('resultselect', (event) => {
          const result = search.getResultsArray()[event.get('index')];
          selectPoint(result?.geometry?.getCoordinates());
        });
        setMapData({ marker });
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
      map?.destroy();
    };
  }, [apiKey]);

  useEffect(() => {
    if (!mapData) return;
    if (destination) mapData.marker.geometry.setCoordinates(destination);
    mapData.marker.options.set('visible', Boolean(destination));
  }, [destination, mapData]);

  return (
    <>
      {status === 'loading' && <p role="status">Загружаем Яндекс Карты…</p>}
      {status === 'error' && <p role="status">Карта недоступна. Введите координаты вручную.</p>}
      <div
        ref={container}
        className="delivery-map"
        hidden={status === 'error'}
        role="region"
        aria-label="Выбор точки доставки на Яндекс Картах"
      />
    </>
  );
}
