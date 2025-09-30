import React, { useRef } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function B3() {
  const inputRef: any = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  return (
    <View>
      <Text>B3</Text>
      <View>
        <Text className="text-center">O nhap lieu</Text>
        <TextInput
          ref={inputRef}
          placeholder="Nhap gi do"
          className="border border-gray-400 p-4 m-2"
        ></TextInput>
        <TouchableOpacity className="bg-red-300" onPress={handleFocus}>
          <Text>Focus vao o nhap lieu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
