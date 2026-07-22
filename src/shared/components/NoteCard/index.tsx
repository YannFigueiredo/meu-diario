import { Note } from "@/shared/types/notes";
import { FC } from "react";
import { View } from "react-native";
import { Text } from "../Text";
import { RateSelector } from "../RateSelector";
import { styles } from "./styles";
import { formatDateWithHour } from "@/shared/utils/formatDate";

interface INoteCardProps {
  note: Note;
}

export const NoteCard: FC<INoteCardProps> = ({ note }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.dateText}>{formatDateWithHour(note.fullDate)}</Text>
      <RateSelector
        starQuantity={5}
        selectedRate={note.rate}
        variant="highlight"
      />
      <Text
        style={styles.descriptionText}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {note.description}
      </Text>
    </View>
  );
};
