import { useEffect, useRef, useState } from 'react';

function readStorage(key, initialValue) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? initialValue;
  } catch {
    return initialValue;
  }
}

export default function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));
  const current = useRef(value);

  useEffect(() => {
    function sync(event) {
      if (event.storageArea !== localStorage || (event.key !== key && event.key !== null)) return;
      current.current = readStorage(key, initialValue);
      setValue(current.current);
    }

    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key, initialValue]);

  function update(change) {
    const next = change(current.current);
    current.current = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // When browser storage is unavailable, keep changes for the current page.
    }
    setValue(next);
  }

  return [value, update];
}
