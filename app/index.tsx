import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Checkbox } from 'expo-checkbox';
import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ToDoType ={
  id: number;
  task: string;
  isDone: boolean;
} 

export default function Index() {
  const todoData = [
    { id: 1, task: "Buy groceries", isDone: false },
    { id: 2, task: "Walk the dog", isDone: true },
    { id: 3, task: "Read a book", isDone: false },
    { id: 4, task: "Write code", isDone: true },
    { id: 5, task: "Exercise", isDone: false },
  ];
  
    const [todos, setTodos] = useState<ToDoType[]>([]);
    const [oldTodos, setOldTodos] = useState<ToDoType[]>([]);
    const [todoText, setTodoText] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState<string>('');

    useEffect(() => {
      const getTodos = async () => {
        try {
          const todos = await AsyncStorage.getItem('my-todo');
          if (todos !== null) {
            setTodos(JSON.parse(todos));
            setOldTodos(JSON.parse(todos));
          }
        } catch (error) {
          console.error('Error loading todos:', error);
        }
      };
      getTodos();
    }, []);

    const addTodo = async () => {
      try{
      const newTodo = {
        id: Math.random(),
        task: todoText,
        isDone: false,
      };
      setTodos([...todos, newTodo]);
      setOldTodos([...todos, newTodo]);
      await AsyncStorage.setItem('my-todo', JSON.stringify([...todos, newTodo]));
      setTodoText('');
      Keyboard.dismiss();
      } catch (error){
        console.error('Error saving todo:', error);
      }
    };
        
    const deleteTodo = async (id: number) => {
      try {
        const updatedTodos = todos.filter((todo) => todo.id !== id);
        await AsyncStorage.setItem('my-todo', JSON.stringify(updatedTodos));
        setTodos(updatedTodos);
      } catch (error) {
        console.error('Error deleting todo:', error);
      }
    };

    const handleDone = async (id:number) => {
      try {
        const updatedTodos = todos.map((todo) => {
          if (todo.id === id) {
            todo.isDone = !todo.isDone;
          } 
          return todo;
        });
        await AsyncStorage.setItem('my-todo', JSON.stringify(updatedTodos));
        setTodos(updatedTodos);
      } catch (error) {
        console.error('Error updating todo:', error);
      }
    };

    const onSearch = (query: string) => {
      if (query === '') {
        setTodos(oldTodos);
      } else {
        const filteredTodos = todos.filter((todo) =>
          todo.task.toLowerCase().includes(query.toLowerCase())
        );
        setTodos(filteredTodos);
      }
    };

    useEffect(() => {
      onSearch(searchQuery);
    }, [searchQuery]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {alert('Clicked!')}}>
        <Ionicons name="menu" size={34} color={'#000000ff'}/>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => {}}>
        <Image source={{uri: 'https://i.pinimg.com/736x/55/7a/e0/557ae0b2ce5b5278f8a1c7fdf9a34cf7.jpg'}} style={{width: 40, height: 40, borderRadius: 20}}/>
        </TouchableOpacity>
      </View>
      
      
      <View style={styles.searchBar}>
        <Ionicons name="search" size={24} color={'#333'}/>
        <TextInput 
        placeholder="Search tasks..." 
        value ={searchQuery} 
        onChangeText={(text) => setSearchQuery(text)}
        style={styles.searchInput}/>
      </View>

      <FlatList 
        data={[...todos].reverse()} 
        keyExtractor={(item) => item.id.toString()} 
        renderItem={({item}) => (
          <ToDoItem todo={item} 
          deleteTodo={deleteTodo} handleTodo={handleDone}/>
        )}
      />

      <KeyboardAvoidingView style={styles.footer} behavior='padding' keyboardVerticalOffset={10}>
        <TextInput placeholder="Add a new task..."
          value={todoText } 
          onChangeText={(text) => setTodoText(text)} 
          style={styles.newTodoInput}
          autoCorrect={false}
          />
        <TouchableOpacity style={styles.addButton} onPress={() => { addTodo(); alert(todoText); }}>
          <Ionicons name="add" size={24} color={'#333'}/>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// --- AQUÍ VA TO DO ITEM (afuera del return , pq este era el error que tenía...) ---
const ToDoItem = ({todo, deleteTodo, handleTodo} : 
  {todo: ToDoType, 
  deleteTodo:(id: number) => void;
  handleTodo:(id: number) => void;
  
}) => (
  <View style={styles.todoContainer}>
    <View style={styles.todoInfoContainer}>
      <Checkbox 
        value={todo.isDone} 
        onValueChange={() => handleTodo(todo.id)} 
        color={todo.isDone ? '#98e0f7ff' : undefined}
      />
      <Text 
        style={[
          styles.todoText,
          todo.isDone && { textDecorationLine: "line-through" }
        ]}
      >
        {todo.task}
      </Text>
    </View>

    <TouchableOpacity 
      onPress={() => {
        deleteTodo(todo.id);
        alert('Deleted' + todo.id );
      }}
    >
      <Ionicons name="trash" size={24} color={'#ff3333'}/>
    </TouchableOpacity>
  </View>
);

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
