import { FC } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import { theme } from "@/shared/theme";

interface IRateSelectorProps {
  starQuantity: number;
  selectedRate?: number;
  onSelectRate?: (rate: number) => void;
  variant?: "default" | "highlight";
}

export const RateSelector: FC<IRateSelectorProps> = ({
  starQuantity,
  selectedRate = 0,
  onSelectRate,
  variant = "default",
}) => {
  const isHighlight = variant === "highlight";

  return (
    <View style={[styles.container, isHighlight && styles.highlightContainer]}>
      {Array.from({ length: starQuantity }).map((_, index) => {
        const rate = index + 1;
        const isSelected = rate <= selectedRate;
        const isFirst = index === 0;
        const isLast = index === selectedRate - 1;

        return (
          <View key={index}>
            {variant === "default" && (
              <TouchableOpacity onPress={() => onSelectRate?.(rate)}>
                <FontAwesome
                  name={isSelected ? "star" : "star-o"}
                  size={36}
                  color={
                    isSelected
                      ? theme.colors.highlight
                      : theme.colors.textPlaceholder
                  }
                />
              </TouchableOpacity>
            )}
            {isHighlight && (
              <View
                style={[
                  styles.starContainer,
                  isSelected && styles.highlightedStar,
                  isFirst && styles.firstStar,
                  isLast && styles.lastStar,
                ]}
              >
                <FontAwesome
                  name={isSelected ? "star" : "star-o"}
                  size={24}
                  color={theme.colors.highlight}
                />
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};
