import { View, Image, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; 
import { StatusBar } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "expo-router";

const Header = ({ title, withBack = false, withClose = false }) => {
  const trueGray900 = "#171717";
  const navigation = useNavigation();

  return (
    <SafeAreaView>
      <StatusBar barStyle="light-content" backgroundColor={trueGray900} />
      <View style={styles.container}>
        <View style={styles.leftSection}>
          {withBack ? (
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back-outline" size={32} color="white" />
            </TouchableOpacity>
          ) : (
            <Image
              source={require("../assets/cnn.png")}
              style={styles.logo}
            />
          )}

          {title ? (
            <Text style={styles.title}>{title}</Text>
          ) : null}
        </View>

        <View style={styles.rightSection}>
          <Image source={require("../assets/facebook.png")} style={styles.icon} />
          <Image source={require("../assets/youtube.png")} style={styles.icon} />
          <Image source={require("../assets/twitter.png")} style={styles.icon} />
          <Image source={require("../assets/search.png")} style={styles.icon} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#171717",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: 12,
  },
  logo: {
    width: 48,
    height: 48,
    marginRight: 12,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  rightSection: {
    flexDirection: "row",
    gap: 32,
  },
  icon: {
    width: 20,
    height: 20,
  },
});

export default Header;