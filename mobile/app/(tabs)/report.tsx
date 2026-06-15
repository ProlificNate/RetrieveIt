import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
  FlatList,
  Animated,
  Dimensions,
  Pressable
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Layout } from '../../constants/theme';
import { createClerkSupabaseClient } from '../../lib/supabase';
import { useAuth } from '@clerk/clerk-expo';
import { useUserStore } from '../../store/useStore';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as FileSystem from 'expo-file-system/legacy';
import { decode } from 'base64-arraybuffer';

// Valid categories matching the DB CHECK constraint
const CATEGORIES = [
  { id: 'Electronics', icon: 'hardware-chip-outline' },
  { id: 'Keys', icon: 'key-outline' },
  { id: 'Clothing', icon: 'shirt-outline' },
  { id: 'Bags', icon: 'briefcase-outline' },
  { id: 'Documents', icon: 'document-text-outline' },
  { id: 'Jewelry', icon: 'diamond-outline' },
  { id: 'Accessories', icon: 'glasses-outline' },
  { id: 'Sports', icon: 'football-outline' },
  { id: 'Books', icon: 'book-outline' },
  { id: 'Other', icon: 'albums-outline' },
] as const;

type Category = typeof CATEGORIES[number]['id'];

const { width } = Dimensions.get('window');

export default function ReportScreen() {
  const { getToken, userId } = useAuth();
  const { triggerRefresh } = useUserStore();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const tabHeight = 60 + (insets.bottom > 0 ? insets.bottom : 8);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState<'lost' | 'found'>('lost');
  const [category, setCategory] = useState<Category>('Other');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Animation values
  const indicatorPosition = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(indicatorPosition, {
      toValue: type === 'lost' ? 0 : 1,
      useNativeDriver: false,
      bounciness: 0,
    }).start();
  }, [type]);

  const handleButtonPressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.96,
      useNativeDriver: true,
      bounciness: 4,
    }).start();
  };

  const handleButtonPressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      useNativeDriver: true,
      bounciness: 4,
    }).start();
  };

  const handleImageOption = () => {
    Alert.alert(
      'Upload Photo',
      'Choose how you want to upload a photo',
      [
        { text: 'Take Photo', onPress: takePhoto },
        { text: 'Choose from Gallery', onPress: pickImage },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'Please allow access to your camera to take a photo.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'Please allow access to your photo library to add an image.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  /**
   * Uploads image to the 'item-images' Supabase Storage bucket.
   */
  const uploadImage = async (uri: string, supabase: any): Promise<string | null> => {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, { encoding: 'base64' });
      const arrayBuffer = decode(base64);

      const fileName = `${userId}/${Date.now()}.jpg`;

      const { data, error } = await supabase.storage
        .from('item-images')
        .upload(fileName, arrayBuffer, {
          contentType: 'image/jpeg',
          upsert: false,
        });

      if (error) {
        console.error('[Storage] Supabase upload error:', error);
        Alert.alert('Image Upload Failed', `Your item will be submitted without an image.\n\nDetails: ${error.message}`);
        return null;
      }

      const { data: { publicUrl } } = supabase.storage.from('item-images').getPublicUrl(data.path);
      return publicUrl;
    } catch (e: any) {
      console.error('[Storage] Unexpected upload code error:', e);
      return null;
    }
  };

  const onSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Missing Field', 'Please enter what the item is.');
      return;
    }
    if (!location.trim()) {
      Alert.alert('Missing Field', 'Please enter where it was last seen or found.');
      return;
    }
    if (!userId) {
      Alert.alert('Authentication', 'You must be signed in to report an item.');
      return;
    }

    setLoading(true);
    try {
      const token = await getToken({ template: 'supabase' });
      if (!token) {
        Alert.alert('Configuration Error', 'Supabase token could not be generated. Please ensure the "supabase" JWT template is configured in Clerk.');
        setLoading(false);
        return;
      }
      const supabase = createClerkSupabaseClient(token);

      let imageUrl: string | null = null;
      if (image) imageUrl = await uploadImage(image, supabase);

      const payload = {
        user_id: userId,
        type,
        title: title.trim(),
        description: description.trim() || null,
        location: location.trim(),
        category,
        date_occurred: new Date().toISOString().split('T')[0],
        image_url: imageUrl,
        status: 'active',
        is_approved: true,
      };

      const { data: insertedItem, error } = await supabase
        .from('items')
        .insert(payload)
        .select('id')
        .single();

      if (error) {
        Alert.alert('Submission Failed', `Could not report your item.\n\n${error.message}`);
        return;
      }

      // Fire matching in the background — do NOT await so it doesn't block the user
      if (insertedItem?.id) {
        const adminUrl = process.env.EXPO_PUBLIC_ADMIN_API_URL;
        const matchSecret = process.env.EXPO_PUBLIC_MATCH_SECRET;
        if (adminUrl && matchSecret) {
          fetch(`${adminUrl}/api/items/${insertedItem.id}/match`, {
            method: 'POST',
            headers: { 'x-match-secret': matchSecret },
          }).then(res => {
            if (!res.ok) console.warn('[Matching] Trigger returned non-OK status:', res.status);
            else console.log('[Matching] Triggered successfully for item:', insertedItem.id);
          }).catch(err => console.warn('[Matching] Could not reach admin API:', err.message));
        }
      }

      triggerRefresh(); // notify profile screen to re-fetch
      Alert.alert('Success! 🎉', 'Your item report was sent securely.', [
        {
          text: 'Got it',
          onPress: () => {
            setTitle('');
            setDescription('');
            setLocation('');
            setImage(null);
            setType('lost');
            setCategory('Other');
            router.push('/');
          },
        },
      ]);
    } catch (e: any) {
      Alert.alert('Error', 'An unexpected connection error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const indicatorWidth = (width - Layout.padding * 2 - 16) / 2;
  const indicatorTransform = indicatorPosition.interpolate({
    inputRange: [0, 1],
    outputRange: [4, indicatorWidth + 4],
  });
  
  const indicatorColor = indicatorPosition.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.warning, Colors.success], // Warning to Success
  });

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Report Item</Text>
          <Text style={styles.headerSubtitle}>Help others find their belongings</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* SEGMENTED CONTROL */}
        <View style={styles.segmentContainer}>
          <Animated.View
            style={[
              styles.segmentIndicator,
              {
                width: indicatorWidth,
                transform: [{ translateX: indicatorTransform }],
                backgroundColor: indicatorColor,
              },
            ]}
          />
          <Pressable style={styles.segmentButton} onPress={() => setType('lost')}>
            <Text style={[styles.segmentButtonText, type === 'lost' && styles.segmentButtonTextActive]}>I Lost It</Text>
          </Pressable>
          <Pressable style={styles.segmentButton} onPress={() => setType('found')}>
            <Text style={[styles.segmentButtonText, type === 'found' && styles.segmentButtonTextActive]}>I Found It</Text>
          </Pressable>
        </View>

        {/* IMAGE UPLOAD CARD */}
        <TouchableOpacity activeOpacity={0.8} style={styles.imageCard} onPress={handleImageOption}>
          {image ? (
            <Image source={{ uri: image }} style={styles.imagePreview} />
          ) : (
            <View style={styles.imageCardPlaceholder}>
              <View style={styles.iconCircle}>
                <Ionicons name="camera-outline" size={32} color={Colors.secondary} />
              </View>
              <Text style={styles.imageCardTitle}>Tap to upload photo</Text>
              <Text style={styles.imageCardSubtitle}>Helps people identify it quickly</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* FORM SECTION */}
        <View style={styles.formGroup}>
          <View style={styles.inputCard}>
            <View style={styles.inputLeftIcon}>
              <Ionicons name="cube-outline" size={20} color={Colors.textMuted} />
            </View>
            <View style={styles.inputBody}>
              <Text style={styles.inputLabel}>Item Name</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="E.g. Apple AirPods Pro"
                placeholderTextColor={Colors.border}
              />
            </View>
          </View>

          <View style={styles.inputCard}>
            <View style={styles.inputLeftIcon}>
              <Ionicons name="location-outline" size={20} color={Colors.textMuted} />
            </View>
            <View style={styles.inputBody}>
              <Text style={styles.inputLabel}>Location</Text>
              <TextInput
                style={styles.input}
                value={location}
                onChangeText={setLocation}
                placeholder="E.g. Library 2nd Floor"
                placeholderTextColor={Colors.border}
              />
            </View>
          </View>

          <TouchableOpacity activeOpacity={0.7} style={styles.inputCard} onPress={() => setShowCategoryPicker(true)}>
            <View style={styles.inputLeftIcon}>
              <Ionicons name="grid-outline" size={20} color={Colors.textMuted} />
            </View>
            <View style={styles.inputBody}>
              <Text style={styles.inputLabel}>Category</Text>
              <Text style={[styles.input, { color: Colors.text, paddingVertical: Platform.OS === 'ios' ? 4 : 0 }]}>
                {category}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={20} color={Colors.textMuted} style={styles.inputRightIcon} />
          </TouchableOpacity>

          <View style={[styles.inputCard, styles.textAreaCard]}>
            <View style={styles.inputLeftIcon}>
              <Ionicons name="document-text-outline" size={20} color={Colors.textMuted} />
            </View>
            <View style={styles.inputBody}>
              <Text style={styles.inputLabel}>Description (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Any distinguishing marks, colors, or features?"
                placeholderTextColor={Colors.border}
                multiline
              />
            </View>
          </View>
        </View>
        
        {/* Helper bottom spacer to lift above the sticky button */}
        <View style={{ height: 24 }} />
      </ScrollView>

      {/* STICKY SUBMIT BUTTON */}
      <View style={[styles.bottomStickyContainer, { paddingBottom: tabHeight + Layout.padding }]}>
        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={onSubmit}
            disabled={loading}
            activeOpacity={1}
            onPressIn={handleButtonPressIn}
            onPressOut={handleButtonPressOut}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitButtonText}>Submit Report</Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* CATEGORY PICKER BOTTOM SHEET */}
      <Modal visible={showCategoryPicker} transparent animationType="fade" onRequestClose={() => setShowCategoryPicker(false)}>
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setShowCategoryPicker(false)} />
          <View style={styles.bottomSheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Select Category</Text>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
              {CATEGORIES.map((item) => {
                const isSelected = category === item.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.sheetItem, isSelected && styles.sheetItemSelected]}
                    onPress={() => {
                      setCategory(item.id);
                      setShowCategoryPicker(false);
                    }}
                  >
                    <View style={styles.sheetItemLeft}>
                      <View style={[styles.sheetIconBox, isSelected && styles.sheetIconBoxSelected]}>
                        <Ionicons name={item.icon as any} size={20} color={isSelected ? Colors.secondary : Colors.textMuted} />
                      </View>
                      <Text style={[styles.sheetItemText, isSelected && styles.sheetItemTextSelected]}>
                        {item.id}
                      </Text>
                    </View>
                    {isSelected && <Ionicons name="checkmark-circle" size={24} color={Colors.secondary} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA', // ultra light grey for premium feel
  },
  scroll: {
    padding: Layout.padding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.padding,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    backgroundColor: '#FAFAFA',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerSpacer: {
    width: 40, // mirrors back button to center text perfectly
  },
  headerTitle: {
    ...Typography.heading2,
    fontSize: 20,
  },
  headerSubtitle: {
    ...Typography.bodyMuted,
    fontSize: 12,
    marginTop: 2,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 30, // pill shape
    padding: 4,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    position: 'relative',
    height: 52,
  },
  segmentIndicator: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    borderRadius: 24, // pill inner
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  segmentButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  segmentButtonText: {
    fontWeight: '600',
    color: Colors.textMuted,
    fontSize: 15,
  },
  segmentButtonTextActive: {
    color: '#FFFFFF',
  },
  imageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    aspectRatio: 16 / 10,
    marginBottom: 24,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageCardPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F0F9FF', // soft blue
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  imageCardTitle: {
    fontWeight: '700',
    color: Colors.text,
    fontSize: 16,
    marginBottom: 4,
  },
  imageCardSubtitle: {
    ...Typography.bodyMuted,
    fontSize: 13,
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  formGroup: {
    gap: 12,
  },
  inputCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  textAreaCard: {
    alignItems: 'flex-start',
  },
  inputLeftIcon: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  inputRightIcon: {
    marginLeft: 'auto',
  },
  inputBody: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  input: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
    padding: 0, // override default padding
    margin: 0,
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
    marginTop: 4,
  },
  bottomStickyContainer: {
    padding: Layout.padding,
    backgroundColor: '#FAFAFA', 
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  submitButton: {
    backgroundColor: '#012c5f', // Colors.primary
    borderRadius: 30, // pill
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  // BOTTOM SHEET
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 12,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
  },
  sheetHandle: {
    width: 40,
    height: 5,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 24,
  },
  sheetTitle: {
    ...Typography.heading2,
    fontSize: 22,
    marginBottom: 20,
  },
  sheetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  sheetItemSelected: {
    // optional styling for selected row background
  },
  sheetItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sheetIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  sheetIconBoxSelected: {
    backgroundColor: '#F0F9FF',
  },
  sheetItemText: {
    fontSize: 17,
    fontWeight: '500',
    color: Colors.text,
  },
  sheetItemTextSelected: {
    color: Colors.secondary,
    fontWeight: '700',
  },
});
