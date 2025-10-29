// import { Ionicons } from "@expo/vector-icons";
// import { useNavigation, useRouter } from "expo-router";
// import React, { useLayoutEffect, useState } from "react";
// import {
//   Button,
//   FlatList,
//   Modal,
//   Pressable,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { SafeAreaView } from "react-native-safe-area-context";
// import TaskListItem from "../../../components/TaskListItem";
// import { MOCK_TASKS } from "../../../constants/MockData";
// import { Task, TaskStatus } from "../../../types";

// export default function TaskListScreen() {
//   const navigation = useNavigation();
//   const router = useRouter();

//   // State để quản lý dữ liệu (giả lập) và modal
//   const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

//   // Thêm nút "Thêm mới" (+) vào header
//   useLayoutEffect(() => {
//     navigation.setOptions({
//       headerRight: () => (
//         <TouchableOpacity onPress={() => router.push("/(tabs)/(tasks)/add")}>
//           <Ionicons
//             name="add-circle"
//             size={30}
//             color="#007AFF"
//             style={{ marginRight: 15 }}
//           />
//         </TouchableOpacity>
//       ),
//     });
//   }, [navigation, router]);

//   // --- Các hàm xử lý giao diện (không xử lý logic thật) ---

//   const handleToggleStatus = (id: string) => {
//     // Chỉ cập nhật UI
//     setTasks((prevTasks) =>
//       prevTasks.map((task) =>
//         task.id === id
//           ? {
//               ...task,
//               status:
//                 task.status === TaskStatus.Completed
//                   ? TaskStatus.Pending
//                   : TaskStatus.Completed,
//             }
//           : task
//       )
//     );
//   };

//   const openDeleteModal = (id: string) => {
//     setSelectedTaskId(id);
//     setModalVisible(true);
//   };

//   const handleDeleteTask = () => {
//     if (selectedTaskId) {
//       setTasks((prevTasks) =>
//         prevTasks.filter((task) => task.id !== selectedTaskId)
//       );
//     }
//     setModalVisible(false);
//     setSelectedTaskId(null);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={tasks}
//         renderItem={({ item }) => (
//           <TaskListItem
//             task={item}
//             onToggleStatus={handleToggleStatus}
//             onDelete={openDeleteModal}
//           />
//         )}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />

//       {/* Modal xác nhận xóa */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={modalVisible}
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalContainer}>
//           <View style={styles.modalView}>
//             <Text style={styles.modalText}>
//               Bạn có chắc chắn muốn xóa công việc này?
//             </Text>
//             <View style={styles.modalButtons}>
//               <Button title="Hủy" onPress={() => setModalVisible(false)} />
//               <Pressable style={styles.deleteButton} onPress={handleDeleteTask}>
//                 <Text style={styles.deleteButtonText}>Xóa</Text>
//               </Pressable>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// // ... (Styles cho màn hình List và Modal)
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f4f4f8",
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0,0,0,0.5)",
//   },
//   modalView: {
//     margin: 20,
//     backgroundColor: "white",
//     borderRadius: 20,
//     padding: 35,
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   modalText: {
//     marginBottom: 20,
//     textAlign: "center",
//     fontSize: 16,
//   },
//   modalButtons: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     width: "100%",
//   },
//   deleteButton: {
//     backgroundColor: "red",
//     borderRadius: 5,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     elevation: 2,
//     marginLeft: 15,
//   },
//   deleteButtonText: {
//     color: "white",
//     fontWeight: "bold",
//     textAlign: "center",
//   },
// });











import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import React, { useEffect, useLayoutEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TaskListItem from "../../../components/TaskListItem";
import axiosInstance from "@/utils/axiosInstance";
import { Task } from "../../../types";

export default function TaskListScreen() {
  const navigation = useNavigation();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Header có nút +
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => router.push("/(tabs)/(tasks)/add")}>
          <Ionicons name="add-circle" size={30} color="#007AFF" style={{ marginRight: 15 }} />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // 🔹 Gọi API lấy danh sách công việc
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      Alert.alert("Lỗi", "Không thể tải danh sách công việc");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchTasks);
    return unsubscribe;
  }, [navigation]);

  // 🔹 Toggle trạng thái
  const handleToggleStatus = async (id: string) => {
    try {
      await axiosInstance.patch(`/tasks/${id}/status`);
      fetchTasks();
    } catch {
      Alert.alert("Lỗi", "Không thể cập nhật trạng thái");
    }
  };

  // 🔹 Xóa task
  const handleDeleteTask = async () => {
    if (!selectedTaskId) return;
    try {
      await axiosInstance.delete(`/tasks/${selectedTaskId}`);
      setModalVisible(false);
      setSelectedTaskId(null);
      fetchTasks();
    } catch {
      Alert.alert("Lỗi", "Không thể xóa công việc");
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskListItem
            task={item}
            onToggleStatus={handleToggleStatus}
            onDelete={(id) => {
              setSelectedTaskId(id);
              setModalVisible(true);
            }}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
      />

      {/* Modal xác nhận xóa */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Bạn có chắc chắn muốn xóa công việc này?</Text>
            <View style={styles.modalButtons}>
              <Pressable onPress={() => setModalVisible(false)}>
                <Text style={{ color: "#007AFF", fontSize: 16 }}>Hủy</Text>
              </Pressable>
              <Pressable style={styles.deleteButton} onPress={handleDeleteTask}>
                <Text style={styles.deleteButtonText}>Xóa</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f8" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 25,
    width: "80%",
    alignItems: "center",
  },
  modalText: { fontSize: 16, textAlign: "center", marginBottom: 20 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", width: "60%" },
  deleteButton: { backgroundColor: "red", padding: 10, borderRadius: 8 },
  deleteButtonText: { color: "#fff", fontWeight: "bold" },
});
