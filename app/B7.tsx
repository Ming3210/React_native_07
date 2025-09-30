import React from 'react';
import { FlatList, Text, useWindowDimensions, View } from 'react-native';

const DATA = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

export default function B7() {
  const { width, height } = useWindowDimensions();
  const isPortrait = height >= width;

  return (
    <View>
      <Text>B7</Text>
      <View className="flex p-4 bg-white">
        <Text className="text-xl font-bold mb-4">
          {isPortrait ? 'Portrait mode (1 cột)' : 'Landscape mode (2 cột)'}
        </Text>

        <FlatList
          data={DATA}
          key={isPortrait ? 'portrait' : 'landscape'}
          numColumns={isPortrait ? 1 : 2}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <Text className="flex-1 m-2 p-5 text-center bg-blue-400 text-white rounded-lg">
              {item}
            </Text>
          )}
        />
      </View>
    </View>
  );
}
