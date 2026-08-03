import { ActivityIndicatorComponent, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import * as Location from "expo-location";
import MapView from "react-native-maps";

interface Coordinates {
  latitude: number;
  longitude: number;
}

export default function MapScreen() {
  const [location, setlocation] = useState<Coordinates | null>(null);
  const [error, setError] = useState<String | null>(null);

  async function getLocation() {
    const permission = await Location.requestForegroundPermissionsAsync();

    if (permission.status !== "granted") {
      setError("Permissão de  localização negada.");
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    setlocation({
      latitude: currentLocation.coords.latitude,
      longitude: currentLocation.coords.longitude,
    });
  }

  useEffect(() => {
    getLocation();
  }, []);

  if(error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View>
        <ActivityIndicatorComponent size="large" color="red" />
        <Text style={styles.loadingText}>Buscando sua localização...</Text>
      </View>
    )
  }

  return( 
  <MapView
    style={styles.map}
    initialRegion={{
      latitude: location.latitude,
      longitude: location.longitude,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    }}
    showsUserLocation
    />
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  error: {
    fontSize: 16,
    textAlign: "center",
  },
  loadingText: {
    fontSize: 16,
    marginTop: 12,
  },
  map: {
    height: "100%",
  },
});
