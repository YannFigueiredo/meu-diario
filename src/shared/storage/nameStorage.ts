import AsyncStorage from "@react-native-async-storage/async-storage";

export const NAME_KEY = "@meu-diario:name";

export const saveName = async (name: string): Promise<boolean> => {
  try {
    await AsyncStorage.setItem(NAME_KEY, name);
    return true;
  } catch (error) {
    console.error("Erro ao salvar o nome:", error);
    return false;
  }
};

export const getName = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(NAME_KEY);
  } catch (error) {
    console.error("Erro ao recuperar o nome:", error);
    return null;
  }
};

export const removeName = async (): Promise<boolean> => {
  try {
    await AsyncStorage.removeItem(NAME_KEY);
    return true;
  } catch (error) {
    console.error("Erro ao remover o nome:", error);
    return false;
  }
};
