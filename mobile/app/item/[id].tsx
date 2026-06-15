  import React, { useEffect, useState } from 'react';
  import { StyleSheet, Text, View, Image, ScrollView, ActivityIndicator, TouchableOpacity, Alert, Modal, TextInput, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
  import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
  import { createClerkSupabaseClient } from '../../lib/supabase';
  import * as ImagePicker from 'expo-image-picker';
  import { Ionicons } from '@expo/vector-icons';
  import { useAuth } from '@clerk/clerk-expo';
  import { Colors, Typography, Layout, SharedStyles } from '../../constants/theme';
  import { Item } from '../../components/ItemCard';

  export default function ItemDetailsScreen() {
    const { id } = useLocalSearchParams();
    const { getToken, userId } = useAuth();
    const router = useRouter();

    const [item, setItem] = useState<Item | null>(null);
    const [loading, setLoading] = useState(true);
    const [claiming, setClaiming] = useState(false);
    const [showClaimForm, setShowClaimForm] = useState(false);
    const [claimMessage, setClaimMessage] = useState('');
    const [proofImage, setProofImage] = useState<string | null>(null);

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
        setProofImage(result.assets[0].uri);
      }
    };

    const uploadProofImage = async (uri: string, supabase: any): Promise<string | null> => {
      try {
        const response = await fetch(uri);
        if (!response.ok) throw new Error('Failed to read local image file.');
        
        const blob = await response.blob();
        const fileName = `${userId}/${Date.now()}_proof.jpg`;

        const { data, error } = await supabase.storage
          .from('Claim_Images')
          .upload(fileName, blob, {
            contentType: 'image/jpeg',
            upsert: false,
          });

        if (error) {
          console.error('[Storage] Upload error:', error);
          Alert.alert('Image Upload Failed', `Your claim will be submitted without an image.\n\nDetails: ${error.message}`);
          return null;
        }

        const { data: { publicUrl } } = supabase.storage.from('Claim_Images').getPublicUrl(data.path);
        return publicUrl;
      } catch (e: any) {
        console.error('[Storage] Unexpected code error:', e);
        return null;
      }
    };

    useEffect(() => {
      // Guard: id must be a non-empty string before hitting Supabase
      if (!id || typeof id !== 'string') {
        Alert.alert('Error', 'Invalid item ID.');
        router.back();
        return;
      }

      const fetchItemDetails = async () => {
        try {
          const token = await getToken({ template: 'supabase' });
          const supabase = createClerkSupabaseClient(token);

          console.log('[ItemDetails] Fetching item:', id);

          const { data, error } = await supabase
            .from('items')
            .select('*')
            .eq('id', id as string)
            .single();

          if (error) {
            console.error('[ItemDetails] Fetch error:', error);
            throw error;
          }
          setItem(data as Item);
        } catch (e: any) {
          console.error('[ItemDetails] Unexpected error:', e);
          Alert.alert('Error', `Could not load item details.\n\n${e?.message ?? ''}`);
          router.back();
        } finally {
          setLoading(false);
        }
      };

      fetchItemDetails();
    }, [id]);

    const submitClaim = async () => {
      if (!item || !userId) return;
      if (!claimMessage.trim()) {
        Alert.alert('Required', 'Please provide a description so the admin can verify your claim.');
        return;
      }

      setClaiming(true);
      try {
        const token = await getToken({ template: 'supabase' });
        const supabase = createClerkSupabaseClient(token);

        console.log('[Claim] Submitting claim for item:', item.id, 'by user:', userId);

        let uploadedImageUrl: string | null = null;
        if (proofImage) {
          uploadedImageUrl = await uploadProofImage(proofImage, supabase);
        }

        const { error } = await supabase.from('claims').insert({
          item_id: item.id,
          claimant_id: userId,
          message: claimMessage.trim(),
          proof_image_url: uploadedImageUrl,
          status: 'pending',
        });

        if (error) {
          console.warn('[Claim] Insert warning:', error);
          if (error.code === '23505') {
            Alert.alert('Already Claimed', 'You have already submitted a claim for this item.');
          } else {
            Alert.alert('Error', `Failed to submit claim.\n\n${error.message}`);
          }
          return;
        }

        setShowClaimForm(false);
        setProofImage(null);
        Alert.alert('Success! ✅', 'Your claim has been submitted. Check your profile for updates.', [
          { text: 'OK', onPress: () => router.back() },
        ]);
      } catch (err: any) {
        console.error('[Claim] Unexpected error:', err);
        Alert.alert('Error', 'An unexpected error occurred. Please try again.');
      } finally {
        setClaiming(false);
      }
    };

    if (loading || !item) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      );
    }

    // item.type is 'lost' | 'found' — this is the correct field for the badge
    // item.status is 'pending_review' | 'active' | 'resolved' | 'rejected'
    const isFound = item.type === 'found';

    return (
      <>
        <Stack.Screen options={{ title: "Item Details", headerBackTitle: "Back" }} />
        <ScrollView contentContainerStyle={styles.container}>
          {item.image_url ? (
            <Image source={{ uri: item.image_url }} style={styles.heroImage} />
          ) : (
            <View style={styles.placeholderHero}>
              <Text style={Typography.bodyMuted}>No Image Available</Text>
            </View>
          )}

          <View style={styles.content}>
            <View style={styles.header}>
              <View style={[SharedStyles.badge, isFound ? SharedStyles.badgeFound : SharedStyles.badgeLost]}>
                <Text style={SharedStyles.badgeText}>{isFound ? 'Found' : 'Lost'}</Text>
              </View>
              <Text style={Typography.bodyMuted}>{new Date(item.created_at).toLocaleDateString()}</Text>
            </View>

            <Text style={Typography.heading1}>{item.title}</Text>
            
            <Text style={styles.locationLabel}>📍 {item.location}</Text>

            <View style={styles.descriptionSection}>
              <Text style={Typography.heading2}>Description</Text>
              <Text style={[Typography.body, styles.descriptionText]}>
                {item.description || "No description provided."}
              </Text>
            </View>

            {isFound && item.status !== 'resolved' && item.status !== 'rejected' && item.user_id !== userId && (
              <TouchableOpacity 
                style={styles.claimButton} 
                onPress={() => setShowClaimForm(true)}
              >
                <Text style={styles.claimButtonText}>Submit a Claim</Text>
              </TouchableOpacity>
            )}

            {item.status === 'resolved' && (
              <View style={styles.resolvedBanner}>
                <Text style={styles.resolvedText}>This item has been successfully resolved.</Text>
              </View>
            )}
          </View>
        </ScrollView>

        <Modal
          visible={showClaimForm}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowClaimForm(false)}
        >
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={Typography.heading2}>Submit a Claim</Text>
              <Text style={[Typography.bodyMuted, { marginTop: 8 }]}>
                Please describe why you believe this is your item. Provide any identifying details like serial numbers, distinct marks, or what's inside.
              </Text>
              
              <TextInput
                style={styles.textInput}
                placeholder="I can prove this is mine because..."
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={5}
                value={claimMessage}
                onChangeText={setClaimMessage}
                textAlignVertical="top"
              />

              <TouchableOpacity activeOpacity={0.8} style={styles.imagePickerButton} onPress={pickImage}>
                {proofImage ? (
                  <Image source={{ uri: proofImage }} style={styles.proofPreview} />
                ) : (
                  <View style={styles.imagePickerPlaceholder}>
                    <Ionicons name="camera-outline" size={24} color={Colors.secondary} />
                    <Text style={styles.imagePickerText}>Upload Proof Photo (Optional)</Text>
                  </View>
                )}
              </TouchableOpacity>

              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.modalButtonCancel]} 
                  onPress={() => { setShowClaimForm(false); setProofImage(null); }}
                  disabled={claiming}
                >
                  <Text style={[styles.modalButtonText, { color: Colors.text }]}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.modalButton, styles.modalButtonSubmit]} 
                  onPress={submitClaim}
                  disabled={claiming}
                >
                  {claiming ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={[styles.modalButtonText, { color: '#fff' }]}>Submit</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </>
    );
  }

  const styles = StyleSheet.create({
    centerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.background,
    },
    container: {
      flexGrow: 1,
      backgroundColor: Colors.background,
      paddingBottom: Layout.padding * 4,
    },
    heroImage: {
      width: '100%',
      aspectRatio: 4/3,
      resizeMode: 'cover',
    },
    placeholderHero: {
      width: '100%',
      aspectRatio: 4/3,
      backgroundColor: Colors.surface,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      padding: Layout.padding,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Layout.gap,
    },
    locationLabel: {
      ...Typography.bodyMuted,
      marginTop: Layout.gap,
      marginBottom: Layout.padding,
    },
    descriptionSection: {
      marginTop: Layout.padding,
      paddingTop: Layout.padding,
      borderTopWidth: 1,
      borderTopColor: Colors.border,
    },
    descriptionText: {
      marginTop: Layout.gap,
      lineHeight: 24,
    },
    claimButton: {
      backgroundColor: Colors.secondary,
      padding: Layout.padding * 1.5,
      borderRadius: Layout.borderRadius,
      alignItems: 'center',
      marginTop: Layout.padding * 2,
    },
    claimButtonDisabled: {
      opacity: 0.7,
    },
    claimButtonText: {
      color: Colors.background,
      fontSize: 18,
      fontWeight: 'bold',
    },
    resolvedBanner: {
      backgroundColor: Colors.surface,
      padding: Layout.padding,
      borderRadius: Layout.borderRadius,
      marginTop: Layout.padding * 2,
      alignItems: 'center',
    },
    resolvedText: {
      ...Typography.body,
      fontWeight: '600',
      color: Colors.success,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: Colors.background,
      borderTopLeftRadius: Layout.borderRadius * 2,
      borderTopRightRadius: Layout.borderRadius * 2,
      padding: Layout.padding * 1.5,
      paddingBottom: Layout.padding * 3,
    },
    textInput: {
      backgroundColor: Colors.surface,
      borderColor: Colors.border,
      borderWidth: 1,
      borderRadius: Layout.borderRadius,
      padding: Layout.padding,
      marginTop: Layout.padding,
      minHeight: 120,
      color: Colors.text,
      fontSize: 16,
    },
    imagePickerButton: {
      marginTop: Layout.padding,
      backgroundColor: Colors.surface,
      borderRadius: Layout.borderRadius,
      borderWidth: 1,
      borderColor: Colors.border,
      borderStyle: 'dashed',
      height: 100,
      overflow: 'hidden',
    },
    imagePickerPlaceholder: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
    },
    imagePickerText: {
      color: Colors.secondary,
      fontWeight: '600',
    },
    proofPreview: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    modalActions: {
      flexDirection: 'row',
      marginTop: Layout.padding * 1.5,
      gap: Layout.gap,
    },
    modalButton: {
      flex: 1,
      padding: Layout.padding,
      borderRadius: Layout.borderRadius,
      alignItems: 'center',
    },
    modalButtonCancel: {
      backgroundColor: Colors.surface,
    },
    modalButtonSubmit: {
      backgroundColor: Colors.secondary,
    },
    modalButtonText: {
      fontWeight: 'bold',
      fontSize: 16,
    }
  });
