import { Note } from "@/shared/types/notes";
import { FC } from "react";
import { TouchableOpacity, View } from "react-native";
import { Text } from "../Text";
import { RateSelector } from "../RateSelector";
import { styles } from "./styles";
import { formatDateWithHour } from "@/shared/utils/formatDate";

interface INoteCardProps {
  note: Note;
  onPress?: () => void;
}

export const NoteCard: FC<INoteCardProps> = ({ note, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={styles.container}
      onPress={onPress}
    >
      <Text style={styles.dateText}>
        {formatDateWithHour(new Date(note.fullDate))}
      </Text>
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
    </TouchableOpacity>
  );
};
