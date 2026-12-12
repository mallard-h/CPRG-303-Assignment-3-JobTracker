import { JobApplication } from "@/types/types";
import { StyleSheet, Text, View, Pressable } from "react-native";

type Props = {
  application: JobApplication;
  onDelete: (id: string) => void;
};



//Good ol' JS array of colours
const COLOURS = {
  Applied: "#FFFDA3",
  Interview: "#73B7FF",
  Offer: "#73FF73",
  Rejected: "#F56C51"
}

export default function ApplicationCard({ application, onDelete }: Props) {
  return (
    <View style={[styles.card, {backgroundColor: COLOURS[application.status]}]}>
      <Text style={styles.text}>Company Name: {application.company}</Text>
      <Text style={styles.text}>Job Title: {application.jobTitle}</Text>
      <Text style={styles.text}>Location: {application.city}</Text>
      <Text style={styles.text}>Date Applied: {application.dateApplied}</Text>
      <Text style={styles.text}>Status: {application.status}</Text>
      <Text style={styles.text}>
        Interview Date: {application.interviewDate || "No Interview date"}
      </Text>
      <Text style={styles.text}>
        Minimum Salary: {application.salaryMin || "Not specified"}
      </Text>
      <Text style={styles.text}>
        Maximum Salary: {application.salaryMax || "Not specified"}
      </Text>
      <Text style={styles.text}>
        Offer Amount: {application.offerAmount || "No Offer has been made"}
      </Text>
      <Text style={styles.text}>
        Contact Email: {application.contactEmail || "Not specified"}
      </Text>
      <Text style={styles.text}>Notes: {application.notes || "No notes."}</Text>

      <Pressable onPress={() => onDelete(application.id)} style={styles.deleteButton}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: "#000",
    borderRadius: 25,
    borderWidth: 1,

  },
  text: {
    fontSize: 16,
    color: "#000",
    padding: 10,
    marginTop: 3,
    fontWeight: "500"
  },
  deleteText: {
    fontSize: 15,
    fontWeight: "600",
    color:"#FF0000"
  },
  deleteButton: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#000",
    backgroundColor: "#FFF",
    alignSelf: "center",
    padding: 6,
    marginBottom: 8
  }
});
