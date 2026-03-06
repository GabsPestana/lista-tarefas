import { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  const [signal, setSignal] = useState(false);
  const [array, setArray] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [inputList, setInputList] = useState<{ task: string, createdAt: string }[]>([]);

  //function changeSignal() {
  //  setSignal(!signal);
  //}

  function appendInput() {
    const newItem = {
      task: inputValue,
      createdAt: new Date().toLocaleString()
    };

    setInputList([...inputList, newItem]);
    setInputValue("");
  }

  return (
    <View 
        style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "skyblue",
         }}
        >
         <ScrollView>
            <TextInput
                value={inputValue}
                onChangeText={setInputValue}
                style={{
                    borderWidth: 1,
                    padding: 10,
                    marginBottom: 10,
                    borderRadius: 5,
                }}
            />

            <Text style={{ padding: 10, fontSize: 30 }}>
                {JSON.stringify(inputList, null, 2)}
            </Text>

            <TouchableOpacity
                onPress={appendInput}
                style={{ padding: 20, backgroundColor: "black", borderRadius: 10 }}
            >
            <Text style={{ color: "white" }}>Clique aqui</Text>
            </TouchableOpacity>
        </ScrollView>
    </View>
  );
}