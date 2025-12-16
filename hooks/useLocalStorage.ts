export function useLocalStorage<T>(key: string, initialValue: T) {
  const read = (): T => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : initialValue;
    } catch {
      return initialValue;
    }
  };

  const write = (value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  return { read, write };
}
