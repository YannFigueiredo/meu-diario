import { useNavigation, useRoute } from "@react-navigation/native";
import { FlatList, View } from "react-native";
import { TNavigationScreenProps, TRouteProps } from "@/Routes";
import { Header } from "@/shared/components/Header";
import { Text } from "@/shared/components/Text";
import { Footer } from "@/shared/components/Footer";
import { Input } from "@/shared/components/Input";
import { styles } from "./styles";
import { useEffect, useState } from "react";
import { Note } from "@/shared/types/notes";
import { getName } from "@/shared/storage/nameStorage";
import { RateSelector } from "@/shared/components/RateSelector";
import { NoteCard } from "@/shared/components/NoteCard";
import { getNotes } from "@/shared/storage/noteStorage";

export const Home = () => {
  const navigation = useNavigation<TNavigationScreenProps>();
  const { params } = useRoute<TRouteProps<"home">>();
  const [name, setName] = useState<string>("");
  const [notes, setNotes] = useState<Note[]>([]);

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

  useEffect(() => {
    const loadNotes = async () => {
      const loadedNotes = await getNotes();

      if (loadedNotes) setNotes(loadedNotes);
    };

    loadNotes();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Header userName={name} />
      <FlatList
        data={notes}
        contentContainerStyle={styles.container}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => navigation.navigate("details", { id: item.id })}
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.homeEmptyTextContainer}>
            <Text variant="subtitleItalic" style={styles.homeEmptyText}>
              Você ainda não{`\n`}registrou seu humor!
            </Text>
          </View>
        )}
      />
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
            <RateSelector
              starQuantity={5}
              onSelectRate={(rate: number) =>
                navigation.navigate("details", { rate: rate })
              }
            />
          )}
        </View>
      </Footer>
    </View>
  );
};
