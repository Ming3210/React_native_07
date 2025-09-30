import React, { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';

function useDebounce(value: any, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}

export default function B8() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      console.log('Search:', debouncedQuery);
    }
  }, [debouncedQuery]);

  return (
    <View className="flex bg-white p-4">
      <Text className="text-2xl font-bold mb-4">Search</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-3 py-2"
        placeholder="Nhập từ khóa..."
        value={query}
        onChangeText={setQuery}
      />
      <View className="mt-4">
        <Text className="text-base">Kết quả (debounced): {debouncedQuery}</Text>
      </View>
    </View>
  );
}
