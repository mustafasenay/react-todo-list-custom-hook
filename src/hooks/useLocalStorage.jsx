import { useState, useEffect } from "react";

function useLocaleStorage(key, initialValue) {
  const [value, setValue] = useState(() => { // Lazy initialization, bu fonksiyon sadece ilk render'da çalışır.
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log('localStorage okuma hatası :', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log('localStorage yazma hatası :', error);
    }
  }), [value, setValue];

  return [value, setValue]
}

export default useLocaleStorage;