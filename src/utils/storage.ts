// storage.ts
import { MMKV } from "react-native-mmkv";

// ✅ Create a single MMKV instance
export const storage = new MMKV();

// ✅ Save any key-value pair
export const saveData = (key: string, value: string | boolean | number) => {
  storage.set(key, value);
};

// ✅ Get string value
export const getStringData = (key: string): string | undefined => {
  return storage.getString(key);
};

// ✅ Get boolean value
export const getBoolData = (key: string): boolean | undefined => {
  return storage.getBoolean(key);
};

// ✅ Get number value
export const getNumberData = (key: string): number | undefined => {
  return storage.getNumber(key);
};

// ✅ Remove key
export const removeData = (key: string) => {
  storage.delete(key);
};

// ✅ Clear all
export const clearStorage = () => {
  storage.clearAll();
};
