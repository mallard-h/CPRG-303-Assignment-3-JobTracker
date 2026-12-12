import type { TextInputProps } from "react-native";
import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = TextInputProps & {
  label: string;
  error?: string; //zod error
  hint?: string; //format reminder
};

const Fields = ({ label, error, hint, ...rest }: Props) => {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, error ? styles.inputBad : null]}
        placeholderTextColor="#94A3B8"
        {...rest}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {!error && hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
};

export default Fields;

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: "#111827",
  },
  inputBad: {
    borderColor: "#DC2626",
    backgroundColor: "#FEF2F2",
  },
  error: {
    fontSize: 13,
    color: "#DC2626",
  },
  hint: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "right",
  },
});
