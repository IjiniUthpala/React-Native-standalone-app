import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, NativeModules, StyleSheet } from 'react-native';

const { StorageModule } = NativeModules;

const App = () => {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('null');

  useEffect(() => {
    StorageModule.getData('savedText')
      .then(setSavedText)
      .catch(() => setSavedText('null'));
  }, []);

  const handleSave = () => {
    StorageModule.saveData('savedText', text)
      .then(() => {
        setSavedText(text);
        setText('');
      })
      .catch(error => alert(error.message));
  };

  const handleDelete = () => {
    StorageModule.deleteData('savedText')
      .then(() => setSavedText('null'))
      .catch(error => alert(error.message));
  };

  const handleClear = () => {
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current stored value is: {savedText}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter text"
        value={text}
        onChangeText={setText}
      />
      <View style={styles.buttonContainer}>
        <Button title="SAVE" onPress={handleSave} />
        <Button title="DELETE" onPress={handleDelete} />
        <Button title="CLEAR" onPress={handleClear} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 20 } });

export default App;
