import ApplicationCard from "@/components/ApplicationCard";
import useStoredState from "@/hooks/useStoredState";
import { JobApplication } from "@/types/types";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLOURS = {
  Applied: "#FFFDA3",
  Interview: "#73B7FF",
  Offer: "#73FF73",
  Rejected: "#F56C51",
};

export default function Index() {
  const {
    value: applications,
    save,
    loading,
    load,
  } = useStoredState<JobApplication[]>("applications", []);

  //Calls the load function from the stored state whenever the screen is loaded
  //This makes it such that applications are reloaded from async storage upon the screen loading
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  //Router for doing stack navigation
  const router = useRouter();

  //THIS BREAKS DELETE FUNCTIONALITY FOR WEB!!!
  //Still works on mobile
  const deleteApplication = (id: string) => {
    Alert.alert("Delete application?", "This cannot be undone.", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updatedApplications = applications.filter(
            (app) => app.id !== id,
          );

          save(updatedApplications);
        },
      },
    ]);
  };

  //State for the selected status
  const [selected, setSelected] = useState("");

  //If a button is selected, filter array to only contain the corresponding status
  const filteredApplications = selected
    ? applications.filter((app) => app.status === selected)
    : applications.reverse();

  if (loading) {
    return (
      <View>
        <Text style={styles.loading}>Loading applications...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView>
      <ScrollView>
        <Text style={styles.h1}>Filter Applications:</Text>
        <View style={styles.filters}>
          <Pressable
            style={[
              styles.filterButton,
              { backgroundColor: COLOURS["Applied"] },
            ]}
            onPress={() =>
              setSelected((current) => (current === "Applied" ? "" : "Applied"))
            }>
            {/*^This nasty looking code is just a toggle^*/}
            <Text style={styles.buttonText}>Applied</Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterButton,
              { backgroundColor: COLOURS["Interview"] },
            ]}
            onPress={() =>
              setSelected((current) =>
                current === "Interview" ? "" : "Interview",
              )
            }>
            <Text style={styles.buttonText}>Interview</Text>
          </Pressable>
          <Pressable
            style={[styles.filterButton, { backgroundColor: COLOURS["Offer"] }]}
            onPress={() =>
              setSelected((current) => (current === "Offer" ? "" : "Offer"))
            }>
            <Text style={styles.buttonText}>Offer</Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterButton,
              { backgroundColor: COLOURS["Rejected"] },
            ]}
            onPress={() =>
              setSelected((current) =>
                current === "Rejected" ? "" : "Rejected",
              )
            }>
            <Text style={styles.buttonText}>Rejected</Text>
          </Pressable>
        </View>
        <FlatList
          data={filteredApplications}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.loading}>There are no applications saved</Text>
          }
          renderItem={({ item }) => (
            <View>
              <Text style={styles.applicationDate}>
                Applied on:
                {new Date(Number(item.id)).toLocaleDateString()}
              </Text>
              {/*This is the key to being able to edit an application, simple stack navigation + passing in application ID*/}
              <Pressable onPress={() => router.push({pathname: "/(tabs)/form", params:{id: item.id}})
              }>
              <ApplicationCard
                application={item}
                onDelete={deleteApplication}
                />
                </Pressable>
            </View>
          )}></FlatList>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loading: {
    fontSize: 24,
    color: "#000",
    alignSelf: "center",
  },
  h1: {
    fontSize: 24,
    fontWeight: "600",
    textDecorationLine: "underline",
    alignSelf: "center",
  },
  filters: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#000",
  },

  filterButton: {
    padding: 5,
    margin: 5,
    borderWidth: 1,
    borderColor: "#000",
  },
  applicationDate: {
    fontSize: 15,
    fontWeight: "600",
    alignSelf: "center",
  },
});
