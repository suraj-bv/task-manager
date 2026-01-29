import { MaterialIcons } from "@expo/vector-icons";
import { StyleProp, TextStyle } from "react-native";

export type IconSymbolName =
  | "home"
  | "flight-takeoff"
  | "check-circle"
  | "checkmark-circle"
  | "done-all"
  | "radio-button-unchecked"
  | "delete"
  | "add-circle"
  | "chevron.right"
  | "chevron-left"
  | "chevron-right"
  | "cube"
  | "share"
  | "more-vert"
  | "delete-outline"
  | "code"
  | "info";

export type IconSymbolProps = {
  name: IconSymbolName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
};

export function IconSymbol({
  name,
  size = 24,
  color = "#000",
  style,
}: IconSymbolProps) {
  return (
    <MaterialIcons name={name as any} size={size} color={color} style={style} />
  );
}
