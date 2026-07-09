import { View } from "react-native";
import { Text } from "@/shared/components/Text";
import { Input } from "@/shared/components/Input";
import { styles } from "./styles";
import { useEffect, useState } from "react";
import { Button } from "@/shared/components/Button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { TNavigationScreenProps } from "@/Routes";

export const SetUserName = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<TNavigationScreenProps>();
  const [name, setName] = useState<string>("");

  return (
    <View style={{ ...styles.container, paddingBottom: insets.bottom }}>
      <View style={styles.inputContainer}>
        <Text style={styles.title}>Qual é o seu nome?</Text>
        <Input
          placeholder="Escreva seu nome aqui..."
          label="Nome"
          value={name}
          autoFocus
          onChangeValue={setName}
        />
      </View>
      <Button
        buttonText="Salvar"
        onPress={() => navigation.popTo("home", { newName: name })}
      />
    </View>
  );
};
