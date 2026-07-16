import { useNavigation, useRoute } from "@react-navigation/native";
import { TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps, TRouteProps } from "@/Routes";
import { Header } from "@/shared/components/Header";
import { Text } from "@/shared/components/Text";
import { Footer } from "@/shared/components/Footer";
import { Input } from "@/shared/components/Input";
import { styles } from "./styles";
import { useEffect, useState } from "react";
import { Note } from "@/shared/types/notes";
import { getName } from "@/shared/storage/nameStorage";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { theme } from "@/shared/theme";

export const Home = () => {
  const navigation = useNavigation<TNavigationScreenProps>();
  const { params } = useRoute<TRouteProps<"home">>();
  const [name, setName] = useState<string>("");
  const [notes, setNotes] = useState<Note[]>();

  useEffect(() => {
    if (params?.newName) setName(params.newName);
  }, [params?.newName]);

  useEffect(() => {
    const loadName = async () => {
      const newName = await getName();

      if (newName) {
        setName(newName);
      }
    };

    loadName();
  }, []);

  return (
    <>
      <Header userName={name} />
      <View style={styles.container}>
        {notes && notes?.length > 0 ? (
          <></>
        ) : (
          <View style={styles.homeEmptyTextContainer}>
            <Text variant="subtitleItalic" style={styles.homeEmptyText}>
              Você ainda não{`\n`}registrou seu humor!
            </Text>
          </View>
        )}
      </View>
      <Footer>
        <View style={styles.footerContainer}>
          <Text style={styles.title}>
            {`${name ? "Como está seu humor hoje?" : "Qual é o seu nome?"}`}
          </Text>
          {!name && (
            <Input
              placeholder="Escreva seu nome aqui..."
              onPress={() => navigation.navigate("setUserName")}
              label="Nome"
            />
          )}
          {name && (
            <View style={styles.footerStarContainer}>
              {Array.from({ length: 5 }).map((_, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() =>
                    navigation.navigate("details", { rate: index + 1 })
                  }
                >
                  <FontAwesome
                    name="star-o"
                    size={36}
                    color={theme.colors.textPlaceholder}
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </Footer>
    </>
  );
};
