import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@clerk/clerk-expo';
import { Colors } from '../../constants/theme';
import { useUnreadNotificationCount } from '../../hooks/useUnreadNotificationCount';
import { usePushNotifications } from '../../hooks/usePushNotifications';
import React from 'react';
import { View, Image, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserStore } from '../../store/useStore';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeIcon from '../../assets/icons/home.icon';
import SearchIcon from '../../assets/icons/search.icon';
import PlusIcon from '../../assets/icons/plus.icon';
import UserIcon from '../../assets/icons/user.icon';
import NotificationIcon from '../../assets/icons/notification';

const LogoHeader = () => (
  <View style={{ marginLeft: 16, paddingVertical: 8 }}>
    <Image 
      source={require('../../assets/images/logo.png')} 
      style={{ height: 32, width: 120, resizeMode: 'contain' }} 
    />
  </View>
);

const NotificationBell = () => {
  const router = useRouter();
  const unreadCount = useUnreadNotificationCount();

  return (
    <TouchableOpacity 
      style={{ marginRight: 16, position: 'relative' }}
      onPress={() => router.push(('/notifications' as any))}
    >
      <NotificationIcon color={Colors.text} size={24} />
      {unreadCount > 0 && (
        <View style={{
          position: 'absolute',
          top: -4,
          right: -4,
          backgroundColor: Colors.error,
          width: 16,
          height: 16,
          borderRadius: 8,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>{unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default function TabLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const insets = useSafeAreaInsets();
  
  // Request permissions and sync token to DB
  usePushNotifications();

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  const tabHeight = 60 + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.secondary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: Colors.background,
          borderTopColor: Colors.border,
          height: tabHeight,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          position: 'absolute',
          elevation: 0,
        },
        headerStyle: {
          backgroundColor: Colors.background,
        },
        headerTitleStyle: {
          color: Colors.text,
          fontWeight: 'bold',
        },
        headerLeft: () => <LogoHeader />,
        headerRight: () => <NotificationBell />,
        headerTitle: '',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} />,
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            if (navigation.isFocused()) {
              useUserStore.getState().triggerRefresh();
            }
          },
        })}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ color }) => <SearchIcon color={color} size={24} />,
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            if (navigation.isFocused()) {
              useUserStore.getState().triggerRefresh();
            }
          },
        })}
      />
      <Tabs.Screen
        name="report"
        options={{
          tabBarLabel: '',
          title: 'Report Item',
          tabBarButton: (props) => (
            <View style={{ flex: 1, alignItems: 'center' }}>
              <TouchableOpacity
                onPress={props.onPress}
                activeOpacity={0.8}
                style={{
                  top: -24, // push up slightly more since tab layout is fixed
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: Colors.secondary,
                  shadowColor: Colors.secondary,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                  elevation: 5,
                }}>
                <PlusIcon color="#FFFFFF" size={30} />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <UserIcon color={color} size={24} />,
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            if (navigation.isFocused()) {
              useUserStore.getState().triggerRefresh();
            }
          },
        })}
      />
    </Tabs>
  );
}
