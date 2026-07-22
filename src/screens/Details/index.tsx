import { useNavigation, useRoute } from "@react-navigation/native";
import { TNavigationScreenProps, TRouteProps } from "@/Routes";
import { View } from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./styles";
import { theme } from "@/shared/theme";
import Feather from "@expo/vector-icons/Feather";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { Text } from "@/shared/components/Text";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { formatDateWithHour } from "@/shared/utils/formatDate";
import { RateSelector } from "@/shared/components/RateSelector";
import { v4 as uuid } from "uuid";

export const Details = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<TNavigationScreenProps>();
  const { params } = useRoute<TRouteProps<"details">>();
  const [rate, setRate] = useState<number>(0);
  const [date, setDate] = useState<Date>(new Date());
  const [description, setDescription] = useState<string>("");
  const [showDateTime, setShowDateTime] = useState(false);

  const handleConfirm = (date: Date) => {
    setDate(date);
    setShowDateTime(false);
  };

  const handleSave = () => {
    navigation.popTo("home", {
      newNote: {
        id: uuid(),
        rate,
        description,
        fullDate: date.getTime(),
      },
    });
  };

  useEffect(() => {
    if (params.rate) setRate(params.rate);
  }, [params.rate]);

  return (
    <View style={{ ...styles.container, paddingBottom: insets.bottom }}>
      <Text style={styles.title}>Como está seu humor agora?</Text>
      <RateSelector
        starQuantity={5}
        onSelectRate={(rate: number) => {
          setRate(rate);
        }}
        selectedRate={rate}
      />
      <Input
        label="Data e Hora"
        onPress={() => setShowDateTime(true)}
        value={formatDateWithHour(date)}
        placeholder="Informe date e hora..."
      />
      <Input
        label="Descreva mais sobre seu humor"
        value={description}
        onChangeValue={setDescription}
        placeholder="Escreva a descrição..."
        multiline
        numberOfLines={16}
        style={styles.textArea}
      />
      <View style={{ flex: 1 }} />
      <View style={styles.actionsContainer}>
        {params.id && (
          <Button variant="danger-outlined">
            <Feather name="trash" size={17} color={theme.colors.error} />
          </Button>
        )}
        <Button
          variant="primary-outlined"
          buttonText="Cancelar"
          fullWidth
          onPress={() => navigation.goBack()}
        />
        <Button buttonText="Salvar" onPress={handleSave} fullWidth />
      </View>
      <DateTimePickerModal
        isVisible={showDateTime}
        mode="datetime"
        date={date}
        onConfirm={handleConfirm}
        onCancel={() => setShowDateTime(false)}
      />
    </View>
  );
};
