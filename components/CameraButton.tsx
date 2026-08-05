import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { TouchableOpacity, StyleSheet } from "react-native";

export default function CameraButton() {
  return (
    <Link href="/camera" asChild>
      <TouchableOpacity style={styles.button}>
        <LinearGradient
          colors={["#6C63FF", "#4A90E2"]}
          style={styles.gradient}
        >
          <FontAwesome name="camera" size={24} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    right: 22,
    bottom: 22,
    borderRadius: 30,
    overflow: "hidden",
    elevation: 8,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  gradient: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
  },
});