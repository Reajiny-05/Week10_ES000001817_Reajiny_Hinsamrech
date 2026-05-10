<<<<<<< HEAD
import * as Location from "expo-location";
import React, { useState } from "react";
import { Button, Dimensions, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Region, UrlTile } from "react-native-maps";
import { supabase } from "../utils/supabase";

type Coordinates = {
  latitude: number;
  longitude: number;
};

// Get the device's screen height for responsive map sizing
const { height } = Dimensions.get("window");

export default function App() {
  const [location, setLocation] = useState<Coordinates | null>(null);

  // async function to get the user's current location
  const getLocation = async(): Promise<void> => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied! Please allow location access.");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });

    const { error } = await supabase.from("locations").insert([
      {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      },
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Location saved to Supabase!");
  };

  // Define the region for the map based on the user's location
  const region: Region | undefined = location
    ? {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : undefined;

  return (
    <View style={styles.container}>
      {!location ? (
        <Button title="Get Geo Location" onPress={getLocation} />
      ) : (
        <>
          <MapView style={styles.map} initialRegion={region}
          
          // add onPress to move the marker
          onPress={(e) => setLocation(e.nativeEvent.coordinate)}
          >
            {/* OpenStreetMap file */}
            <UrlTile urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {/* Marker */}
            <Marker coordinate={location} title="My Location" 
            // add allow dragging
            draggable 
            // update state
            onDragEnd={(e) => setLocation(e.nativeEvent.coordinate)}
            />




          </MapView>

          <View style={styles.info}>
            <Text>Latitude: {location.latitude}</Text>
            <Text>Longitude: {location.longitude}</Text>

            <Button title="Refresh Location" onPress={getLocation} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  map: {
    height: height * 0.5,
    width: "100%",

  },
  info: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
});
||||||| empty tree
=======
import * as Location from "expo-location";
import React, { useState } from "react";
import { Button, Dimensions, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Region, UrlTile } from "react-native-maps";

type Coordinates = {
  latitude: number;
  longitude: number;
};

// Get the device's screen height for responsive map sizing
const { height } = Dimensions.get("window");

export default function App() {
  const [location, setLocation] = useState<Coordinates | null>(null);

  // async function to get the user's current location
  const getLocation = async(): Promise<void> => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied! Please allow location access.");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  // Define the region for the map based on the user's location
  const region: Region | undefined = location
    ? {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : undefined;

  return (
    <View style={styles.container}>
      {!location ? (
        <Button title="Get Geo Location" onPress={getLocation} />
      ) : (
        <>
          <MapView style={styles.map} initialRegion={region}
          
          // add onPress to move the marker
          onPress={(e) => setLocation(e.nativeEvent.coordinate)}
          >
            {/* OpenStreetMap file */}
            <UrlTile urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {/* Marker */}
            <Marker coordinate={location} title="My Location" 
            // add allow dragging
            draggable 
            // update state
            onDragEnd={(e) => setLocation(e.nativeEvent.coordinate)}
            />




          </MapView>

          <View style={styles.info}>
            <Text>Latitude: {location.latitude}</Text>
            <Text>Longitude: {location.longitude}</Text>

            <Button title="Refresh Location" onPress={getLocation} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  map: {
    height: height * 0.5,
    width: "100%",

  },
  info: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
});
>>>>>>> 06a6d0bd8f7ba9688f1ceedc206ec7da36eb466d
