import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


export default function Index() {
  const {top} = useSafeAreaInsets();
  return (
    <View style = {[styles.container, {paddingTop: top}]}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, placeat. Eius iste ut nesciunt cupiditate praesentium non laudantium facilis at!</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    display: "flex",
    flexDirection: "column",
    backgroundColor: "red",
    height: 20,
  },

  view: {
    margin: 20,
  },
});
