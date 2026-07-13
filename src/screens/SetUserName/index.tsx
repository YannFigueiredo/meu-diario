import { View } from "react-native";
import { Text } from "@/shared/components/Text";
import { Input } from "@/shared/components/Input";
import { styles } from "./styles";
import { useEffect, useState } from "react";
import { Button } from "@/shared/components/Button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { TNavigationScreenProps } from "@/Routes";
import { saveName } from "@/shared/storage/nameStorage";

export const SetUserName = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<TNavigationScreenProps>();
  const [name, setName] = useState<string>("");

  const handleStorageName = async () => {
    try {
      await saveName(name);

      navigation.popTo("home", { newName: name });
    } catch {
      console.error("Erro ao salvar o nome. Por favor, tente novamente.");
    }
  };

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
      <Button buttonText="Salvar" onPress={handleStorageName} />
    </View>
  );
};
