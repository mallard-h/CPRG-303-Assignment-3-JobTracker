import Fields from "@/components/Fields";
import useStoredState from "@/hooks/useStoredState";
import { JobApplication } from "@/types/types";
import { ListingValues, listingSchema } from "@/zSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  params: { id?: string }; //Must pass an object so typescript doesnt yell at me
};

export default function JobForm({ params }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting, isSubmitSuccessful },
  } = useForm<ListingValues>({
    resolver: zodResolver(listingSchema),
    mode: "onTouched",
    defaultValues: {
      company: "",
      jobTitle: "",
      city: "",
      dateApplied: "",
      status: "Applied",
      interviewDate: "",
      salaryMin: "",
      salaryMax: "",
      offerAmount: "",
      contactEmail: "",
      notes: "",
    },
  });

  //Use custom hook, applications are stored in the array: applications
  const {
    value: applications,
    save,
    loading,
  } = useStoredState<JobApplication[]>("applications", []);

  //if an application exists, grab it
  const application = applications.find((app) => app.id === params.id);

  //The money-maker line that actually populates the field with a form if we are trying to edit one
  useEffect(() => {
    if (!loading && application) {
      reset(application);
    }
  }, [loading, application, reset]);

  //obSubmit handles form submission, saves to async using hook, and resets form
  //If an existing form has been editied, do not save more of them
  const onSubmit = async (values: ListingValues) => {
    if (params.id) {
      const updatedApplications = applications.map(
        (app) => (app.id === params.id ? { ...app, ...values } : app), //If this is the application we are editing, then save, otherwise keep iterating
      );
      await save(updatedApplications); //Save that updated guy
    } else {
      const newApplication: JobApplication = {
        //Create a new application to save from the form's values
        ...values,
        id: Date.now().toString(),
      };
      await save([...applications, newApplication]); //Save that guy
      reset();
    }
  };

  const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

  return (
    <View>
      <Text style={styles.h1}>Job Application Form</Text>
      <Controller
        control={control}
        name="company"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Company name:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.company?.message}
            hint={`${value.length}/50`}
            placeholder="Google, Temu, CIA, etc."
          />
        )}
      />
      <Controller
        control={control}
        name="jobTitle"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Job Title: "
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.jobTitle?.message}
            hint={`${value.length}/60`}
            placeholder="Engineer, Intern, Benchwarmer, etc."
          />
        )}
      />
      <Controller
        control={control}
        name="city"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Job Location:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.city?.message}
            hint={"City where job is located or Remote"}
            placeholder="Calgary, Berlin, etc. Or remote"
          />
        )}
      />
      <Controller
        control={control}
        name="dateApplied"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Date Applied:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.dateApplied?.message}
            hint={"Date must be in the past and following the format"}
            placeholder="Format: YYYY-MM-DD"
          />
        )}
      />

      <Controller
        control={control}
        name="status"
        render={({ field }) => (
          <View>
            <Text style={styles.statusText}>Application Status: </Text>
            <View style={styles.statusView}>
              {STATUSES.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => field.onChange(s)}
                  style={styles.statusButton}>
                  <Text
                    style={field.value === s ? styles.selected : styles.option}>
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      />

      <Controller
        control={control}
        name="interviewDate"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Date of Interview: "
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.interviewDate?.message}
            hint={"Date must be in the past and following the format"}
            placeholder="Format: YYYY-MM-DD"
          />
        )}
      />

      <Controller
        control={control}
        name="salaryMin"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Minimum Salary:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.salaryMin?.message}
            hint={"Minimum salary you are looking for"}
            placeholder="Optional"
          />
        )}
      />

      <Controller
        control={control}
        name="salaryMax"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Maximum Salary:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.salaryMax?.message}
            hint={"Whole number, no symbols($ , .)"}
            placeholder="Optional"
          />
        )}
      />
      <Controller
        control={control}
        name="offerAmount"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Amount Offered to You:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.offerAmount?.message}
            hint={"Whole number, no symbols($ , .)"}
            placeholder="Optional"
          />
        )}
      />
      <Controller
        control={control}
        name="contactEmail"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Email of Company Contact:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.contactEmail?.message}
            hint={"Must be in proper email format: example@somewhere.com"}
            placeholder="Guy@place.com"
          />
        )}
      />
      <Controller
        control={control}
        name="notes"
        render={({ field: { value, onChange, onBlur } }) => (
          <Fields
            label="Notes:"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.notes?.message}
            hint={"Important things to know, parking, etc."}
            placeholder="Any extra notes here: (Optional)"
          />
        )}
      />
      <Pressable
        style={[styles.button, (!isValid || isSubmitting) && styles.buttonOff]}
        disabled={!isValid || isSubmitting}
        onPress={() => handleSubmit(onSubmit)()}>
        <Text style={styles.buttonText}>
          {isSubmitting ? "Saving..." : "Save Form"}
        </Text>
      </Pressable>
      {isSubmitSuccessful ? (
        <View style={styles.done}>
          <Text style={styles.doneText}>Job Form saved!</Text>
        </View>
      ) : null}
    </View> //OUTER VIEW END
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 25,
    fontWeight: "500",
    marginBottom: 10,
    textDecorationLine: "underline",
    alignSelf: "center",
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  selected: {
    color: "#00ff22",
    fontSize: 16,
  },
  option: {
    color: "Pink",
  },
  statusButton: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderRadius: 7,
    padding: 4,
    alignSelf: "flex-start",
    marginTop: 6,
  },
  button: {
    backgroundColor: "#a9f5a5",
    borderRadius: 6,
    padding: 8,
    margin: 10,
    alignItems: "center",
    borderColor: "#000",
    borderWidth: 1,
  },
  buttonOff: {
    backgroundColor: "#fdfcdd",
    borderColor: "#8b8989",
    borderWidth: 1,
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
  done: {
    backgroundColor: "#EFF6FF",
    borderColor: "#1D4ED8",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  doneText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E3A8A",
  },
  statusView: {
    flexDirection: "row",
    gap: 6,
    justifyContent: "space-evenly",
    marginBottom: 5,
  },
});
