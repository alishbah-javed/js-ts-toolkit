interface BaseObject {
  [key: string]: any;
}

export const deepClone = <T>(obj: T): T => structuredClone(obj);

export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number = 300
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const fetchData = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<T | null> => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return (await response.json()) as T;
  } catch (error) {
    console.error("Fetch Error:", error instanceof Error? error.message : error);
    return null;
  }
};

export const groupBy = <T extends BaseObject, K extends keyof T>(
  array: T[],
  key: K
): Record<string, T[]> => {
  return array.reduce((result, item) => {
    const groupKey = String(item[key]);
    result[groupKey] = result[groupKey]?? [];
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
};