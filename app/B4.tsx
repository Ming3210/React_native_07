import { useNetInfo } from '@react-native-community/netinfo';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function B4() {
  const [connected, setConnected] = useState(false);
  const { type, isConnected }: any = useNetInfo();

  useEffect(() => {
    setConnected(isConnected);
  }, [isConnected]);

  return (
    <View>
      <Text>B4</Text>
      <View>
        <Text>Trạng thái kết nối mạng</Text>
        <Text>Có kết nối không: {connected ? 'Có' : 'Không'}</Text>
        <Text>Loại kết nối: {type}</Text>
      </View>
    </View>
  );
}
