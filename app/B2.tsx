import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function B2() {
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);
  const [second, setSecond] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();
      setHour(date.getHours());
      setMinute(date.getMinutes());
      setSecond(date.getSeconds());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <View>
      <Text>B2</Text>
      <View>
        <Text>
          {hour}:{minute}:{second}
        </Text>
      </View>
    </View>
  );
}
