import { useState } from "react";
import { Text, Button, ScrollView, Modal, Alert, Pressable, View, StyleSheet, FlatList } from "react-native";
import { Image } from "expo-image";
import SearchBar from "./components/SearchBar";

const orders = [
  { id: "1", name: "Acua Pana" },
  { id: "2", name: "Fiji" },
  { id: "3", name: "SmartWater" },
];

const Index = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  const handleCloseModal = () => {
    setModalVisible(false);
    Alert.alert("Modal has been closed.");
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.header}>
        <Text style={styles.caption}>Welcome to my Home Screen</Text>
      </View>
      <View style={styles.card}>
        <Image
          source={require("../assets/images/Lupian.jpg")}
          style={styles.logo}
        />
        <SearchBar />
        <View style={styles.buttonRow}>
          <Button
            title="Orders"
            color="#3b5998"
            onPress={() => setShowOrders(!showOrders)}
          />
          <Button
            title="Show Modal"
            color="#ff9800"
            onPress={() => setModalVisible(true)}
          />
        </View>
      </View>
      {showOrders && (
        <View style={styles.ordersSection}>
          <Text style={styles.ordersTitle}>Orders</Text>
          <FlatList
            data={orders}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.orderItem}>
                <Text style={styles.orderText}>{item.name}</Text>
              </View>
            )}
          />
        </View>
      )}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <Pressable style={styles.modalOverlay} onPress={handleCloseModal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🏡 Home Modal</Text>
            <Text style={styles.modalText}>Tap anywhere to close.</Text>
          </View>
        </Pressable>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 24,
  },
  header: {
    marginBottom: 30,
    alignItems: "center",
  },
  caption: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#222",
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    width: "100%",
    maxWidth: 400,
    marginBottom: 24,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#3b5998",
    backgroundColor: "#b3e5fc",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 18,
    gap: 12,
  },
  ordersSection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    width: "100%",
    maxWidth: 400,
    marginBottom: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  ordersTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3b5998",
    marginBottom: 16,
  },
  orderItem: {
    backgroundColor: "#f4ff81",
    borderRadius: 8,
    padding: 12,
    marginVertical: 6,
    width: 220,
    alignItems: "center",
  },
  orderText: {
    fontSize: 18,
    color: "#222",
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(59,89,152,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff3e0",
    padding: 32,
    borderRadius: 18,
    alignItems: "center",
    minWidth: 260,
    borderWidth: 2,
    borderColor: "#ff9800",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#3b5998",
  },
  modalText: {
    fontSize: 16,
    color: "#ff9800",
  },
});

export default Index;