import JobForm from "@/components/JobForm";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//imports for edit feature
import { useLocalSearchParams } from "expo-router";

export default function Form() {
  //Grabs the id from router if we got here from pressing an existing application
  const params = useLocalSearchParams<{ id?: string }>();
  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.form}>
          <JobForm params={params} /> {/*Pass the params from router into job form*/}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: "#fdfcdd",
    borderRadius: 25,
    borderColor: "#000",
    borderWidth: 1,
    margin: 10,
    padding: 10,
  },
});
