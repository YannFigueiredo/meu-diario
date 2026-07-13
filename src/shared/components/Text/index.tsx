import { FC } from "react";
import { Text as RNText, TextProps } from "react-native";
import { theme } from "@/shared/theme";

interface ITextProps extends TextProps {
  variant?: "title" | "subtitle" | "subtitleItalic" | "text" | "smallText";
}

export const Text: FC<ITextProps> = ({ variant = "text", ...props }) => {
  return (
    <RNText {...props} style={[theme.typography[variant], props?.style]}>
      {props.children}
    </RNText>
  );
};
