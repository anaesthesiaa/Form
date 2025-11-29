import React, { useState, useRef, useEffect } from 'react';
import {View, Text, TextInput, Switch, Pressable, Alert, StyleSheet, ScrollView, KeyboardAvoidingView, Platform} from 'react-native';

const App = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [subscribe, setSubscribe] = useState(false);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});

  const passwordRef = useRef();

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Имя не может быть пустым';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Имя должно быть минимум 2 символа';
    }

    if (!email.trim()) {
      newErrors.email = 'Email не может быть пустым';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Введите корректный email';
    }

    if (!password) {
      newErrors.password = 'Пароль не может быть пустым';
    } else if (password.length < 6) {
      newErrors.password = 'Пароль должен быть минимум 6 символов';
    }

    if (comment.length > 200) {
      newErrors.comment = 'Комментарий не может быть длиннее 200 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate();
  }, [name, email, password, comment]);

  const handleRegister = () => {
    if (validate()) {
      Alert.alert(
        'Регистрация успешна',
        `Имя: ${name}\nEmail: ${email}\nПароль: ${password}\nПодписка: ${
          subscribe ? 'Да' : 'Нет'
        }\nКомментарий: ${comment}`
      );

      setName("");
      setEmail("");
      setPassword("");
      setSubscribe(false);
      setComment("");
    } else {
      Alert.alert('Ошибка', 'Проверьте правильность заполнения полей');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
      
        <Text style={styles.title}>Форма регистрации</Text>

        <TextInput
          style={styles.input}
          placeholder='Имя'
          value={name}
          onChangeText={setName}
          returnKeyType='next'
          onSubmitEditing={() => passwordRef.current.focus()}
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}

        <TextInput
          style={styles.input}
          placeholder='Email'
          value={email}
          onChangeText={setEmail}
          keyboardType='email-address'
          autoCapitalize='none'
          returnKeyType='next'
          onSubmitEditing={() => passwordRef.current.focus()}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <TextInput
          style={styles.input}
          placeholder='Пароль'
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          ref={passwordRef}
          returnKeyType='done'
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <View style={styles.switchContainer}>
          <Text>Подписка на новости</Text>
          <Switch value={subscribe} onValueChange={setSubscribe} />
        </View>

        <TextInput
          style={styles.input}
          placeholder='Комментарий'
          value={comment}
          onChangeText={setComment}
          multiline={true}
          numberOfLines={4}
          maxLength={200}
        />
        <Text style={styles.charCount}>{comment.length}/200</Text>
        {errors.comment && <Text style={styles.error}>{errors.comment}</Text>}

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>Зарегистрироваться</Text>
        </Pressable>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 30,
    alignItems: 'stretch',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 4,
    
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  charCount: {
    textAlign: 'right',
    marginBottom: 8,
    color: '#666',
  },
  button: {
    padding: 12,
    backgroundColor: '#3CB371',
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  error: {
    color: 'red',
    marginBottom: 8,
    fontSize: 12,
  },
});

export default App;