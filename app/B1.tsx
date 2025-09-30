import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function B1() {
  const [count, setCount] = useState(0);
  return (
    <View>
      <Text>B1</Text>
      <View>
        <Text className="text-center">{count}</Text>
        <View className="flex w-full justify-center gap-4 flex-row">
          <TouchableOpacity
            className="bg-red-500 p-2 rounded text-white w-1/4"
            onPress={() => setCount(count + 1)}
          >
            <Text className="text-center">+</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="bg-red-500 p-2 rounded text-white w-1/4"
            onPress={() => setCount(count - 1)}
          >
            <Text className="text-center">-</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
