import { FC } from "react";
import { View } from "react-native";
import { styles } from "./styles";

interface IFooterProps {
  children?: React.ReactNode;
}

export const Footer: FC<IFooterProps> = ({ children }) => {
  return <View style={styles.container}>{children}</View>;
};
