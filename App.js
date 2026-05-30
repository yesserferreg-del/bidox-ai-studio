import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Picker,
  StyleSheet,
  Alert,
  Share,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const App = () => {
  const [mode, setMode] = useState('banner');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('');
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const styles = [
    { label: '🎨 عادي', value: '' },
    { label: '🌈 نيون', value: 'neon cyberpunk style' },
    { label: '🎌 أنمي', value: 'anime style' },
    { label: '📸 واقعي', value: 'realistic ultra detailed' },
    { label: '🤖 سايبربانك', value: 'cyberpunk futuristic' },
  ];

  const generate = async () => {
    if (!prompt.trim()) {
      Alert.alert('تنبيه', 'اكتب وصف الصورة!');
      return;
    }

    setLoading(true);

    try {
      const finalPrompt = `${prompt}, ${style}, high quality, detailed`;
      const width = mode === 'banner' ? 512 : 200;
      const height = mode === 'banner' ? 200 : 200;

      const url =
        'https://image.pollinations.ai/prompt/' +
        encodeURIComponent(finalPrompt) +
        '?width=' +
        width +
        '&height=' +
        height;

      setImageUrl(url);
      setLoading(false);
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ في توليد الصورة');
      setLoading(false);
    }
  };

  const downloadImage = async () => {
    if (!imageUrl) return;

    try {
      setLoading(true);
      const fileName = 'bidox-ai-' + Date.now() + '.png';
      const fileUri = FileSystem.documentDirectory + fileName;

      await FileSystem.downloadAsync(imageUrl, fileUri);
      await Sharing.shareAsync(fileUri);
      setLoading(false);
    } catch (error) {
      Alert.alert('خطأ', 'لم يتمكن من تحميل الصورة');
      setLoading(false);
    }
  };

  return (
    <ScrollView style={S.container}>
      <View style={S.app}>
        <Text style={S.header}>🔥 BIDOX AI Studio</Text>

        <View style={S.card}>
          {/* Tabs */}
          <View style={S.tabs}>
            <TouchableOpacity
              style={[S.tab, mode === 'banner' && S.activeTab]}
              onPress={() => setMode('banner')}
            >
              <Text style={S.tabText}>🎮 بنر</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[S.tab, mode === 'avatar' && S.activeTab]}
              onPress={() => setMode('avatar')}
            >
              <Text style={S.tabText}>👤 افتار</Text>
            </TouchableOpacity>
          </View>

          {/* Prompt Input */}
          <TextInput
            style={S.input}
            placeholder="اكتب وصف الصورة..."
            placeholderTextColor="#888"
            value={prompt}
            onChangeText={setPrompt}
            multiline
          />

          {/* Style Picker */}
          <View style={S.pickerContainer}>
            <Picker
              style={S.picker}
              selectedValue={style}
              onValueChange={(itemValue) => setStyle(itemValue)}
            >
              {styles.map((s, idx) => (
                <Picker.Item key={idx} label={s.label} value={s.value} />
              ))}
            </Picker>
          </View>

          {/* Generate Button */}
          <TouchableOpacity
            style={S.button}
            onPress={generate}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={S.buttonText}>🚀 توليد الصورة</Text>
            )}
          </TouchableOpacity>

          {/* Image Display */}
          {imageUrl && (
            <>
              <Image
                source={{ uri: imageUrl }}
                style={[
                  S.image,
                  { aspectRatio: mode === 'banner' ? 512 / 200 : 1 },
                ]}
              />
              <TouchableOpacity
                style={S.button}
                onPress={downloadImage}
              >
                <Text style={S.buttonText}>⬇️ تحميل الصورة</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const S = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1220',
  },
  app: {
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginVertical: 10,
  },
  card: {
    backgroundColor: '#111a2e',
    padding: 15,
    borderRadius: 20,
  },
  tabs: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    padding: 10,
    backgroundColor: '#1c2a46',
    borderRadius: 12,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#7c3aed',
  },
  tabText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    width: '100%',
    padding: 12,
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: '#0f172a',
    color: 'white',
    minHeight: 50,
  },
  pickerContainer: {
    marginTop: 10,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    overflow: 'hidden',
  },
  picker: {
    color: 'white',
  },
  button: {
    width: '100%',
    padding: 12,
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  image: {
    width: '100%',
    marginTop: 15,
    borderRadius: 15,
    backgroundColor: '#0f172a',
  },
});

export default App;
