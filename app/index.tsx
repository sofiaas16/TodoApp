import { Ionicons } from '@expo/vector-icons';
import { Checkbox } from 'expo-checkbox';
import { FlatList, Image, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const todoData = [
    { id: 1, task: "Buy groceries", isDone: false },
    { id: 2, task: "Walk the dog", isDone: true },
    { id: 3, task: "Read a book", isDone: false },
    { id: 4, task: "Write code", isDone: true },
    { id: 5, task: "Exercise", isDone: false },
  ];
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {alert('Clicked!')}}>
        <Ionicons name="menu" size={34} color={'#fff'}/>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => {}}>
        <Image source={{uri: 'https://i.pinimg.com/736x/55/7a/e0/557ae0b2ce5b5278f8a1c7fdf9a34cf7.jpg'}} style={{width: 40, height: 40, borderRadius: 20}}/>
        </TouchableOpacity>
      </View>
      
    <View style={styles.searchBar}>
      <Ionicons name="search" size={24} color={'#333'}/>
      <TextInput placeholder="Search tasks..." style={styles.searchInput}/>
    </View>

      <FlatList data={todoData} keyExtractor={(item) => item.id.toString()} renderItem={({item}) =>(
        <View style={styles.todoContainer}>
          <View style={styles.todoInfoContainer}>
            <Checkbox value={item.isDone}/>
            <Text 
              style={[
                styles.todoText,
                item.isDone && { textDecorationLine: "line-through" }
              ]}>
              {item.task}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => {
              alert('Deleted' + item.id );
            }}>
              <Ionicons name="trash" size={24} color={'#ff3333'}/>
          </TouchableOpacity>
        </View>
      )}/>

      <KeyboardAvoidingView style={styles.footer} behavior='padding' keyboardVerticalOffset={10}>
        <TextInput placeholder="Add a new task..."/>
        <TouchableOpacity style={styles.addButton} onPress={() => {}}>
          <Ionicons name="add" size={24} color={'#333'}/>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f556',
  },
  header:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    gap: 10,
    marginBottom: 20
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },

  todoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },

  todoInfoContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  
  todoText: {
    fontSize: 16,
    color: '#333'
  },

  footer:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  newTodoInput: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    color: '#333',
  },

  addButton: {
    backgroundColor: '#98e0f7ff',
    padding: 8,
    borderRadius: 10,
    marginLeft: 20,
  },

});
