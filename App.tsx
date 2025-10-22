import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, LayoutAnimation, Platform, UIManager, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

// Enable Layout animations on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Course = '' | 'Starter' | 'Main' | 'Dessert';

interface Dish {
  id: string;
  name: string;
  description: string;
  course: Course;
  price: number;
}

export default function App() {
  const [menu, setMenu] = useState<Dish[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<Course>('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    // Trim inputs to avoid spaces counting as content
    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const trimmedPrice = price.trim();

    if (!trimmedName || !trimmedDesc || !course || trimmedPrice === '') {
      setError('Please fill in all fields');
      return;
    }
    const priceNum = parseFloat(trimmedPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Price must be a positive number');
      return;
    }

    const newDish: Dish = {
      id: Date.now().toString(),
      name: trimmedName,
      description: trimmedDesc,
      course,
      price: priceNum,
    };

    // Animate the insertion
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMenu([...menu, newDish]);

    // Reset form
    setName('');
    setDescription('');
    setCourse('');
    setPrice('');
    setError('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Private Chef Menu Manager</Text>

      <Text style={styles.subtitle}>Add a Dish</Text>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Dish name"
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Description"
          multiline
        />
        <Picker
          selectedValue={course}
          onValueChange={(value: Course) => setCourse(value)}
          style={styles.input}
        >
          <Picker.Item label="Select course" value="" />
          <Picker.Item label="Starter" value="Starter" />
          <Picker.Item label="Main" value="Main" />
          <Picker.Item label="Dessert" value="Dessert" />
        </Picker>
        <TextInput
          style={styles.input}
          value={price}
          onChangeText={setPrice}
          placeholder="Price (ZAR)"
          keyboardType="numeric"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button title="Add to Menu" onPress={handleAdd} color="#1f5e91" />
      </View>

      <Text style={styles.subtitle}>Menu Items ({menu.length})</Text>
      <ScrollView contentContainerStyle={styles.menuList}>
        {menu.map((dish) => (
          <View key={dish.id} style={styles.card}>
            <Text style={styles.course}>{dish.course}</Text>
            <Text style={styles.name}>{dish.name}</Text>
            <Text style={styles.description}>{dish.description}</Text>
            <Text style={styles.price}>
              R{dish.price.toFixed(2)}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f3f7fb',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10375c',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#10375c',
    marginTop: 16,
    marginBottom: 8,
  },
  form: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 4,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  error: {
    color: '#c0392b',
    marginBottom: 8,
  },
  menuList: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 4,
    borderLeftColor: '#1f5e91',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  course: {
    color: '#1f5e91',
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10375c',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 8,
  },
  price: {
    fontWeight: '600',
    color: '#10375c',
  },
});
