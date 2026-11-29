import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { COLORS } from './src/constants/theme';
import { TalentProvider, useTalent } from './src/context/TalentContext';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { SignInScreen } from './src/screens/SignInScreen';
import { ForgotPasswordScreen } from './src/screens/ForgotPasswordScreen';
import { RegisterContactScreen } from './src/screens/RegisterContactScreen';
import { VerifyEmailScreen } from './src/screens/VerifyEmailScreen';
import { RegisterRolesScreen } from './src/screens/RegisterRolesScreen';
import { RegisterVaultScreen } from './src/screens/RegisterVaultScreen';
import { HomeDashboardScreen } from './src/screens/HomeDashboardScreen';
import { MatchesScreen } from './src/screens/MatchesScreen';
import { ProfileSettingsScreen } from './src/screens/ProfileSettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.navy,
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: { height: 64, paddingBottom: 8, paddingTop: 6 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeDashboardScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 18 }}>🏠</Text> }}
      />
      <Tab.Screen
        name="Matches"
        component={MatchesScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 18 }}>⚡</Text> }}
      />
      <Tab.Screen
        name="CV Vault"
        component={RegisterVaultScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 18 }}>📄</Text> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileSettingsScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 18 }}>👤</Text> }}
      />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { isAuthenticated, isLoadingSession } = useTalent();

  if (isLoadingSession) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.navy, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.cyan} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <MainTabs />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="RegisterContact" component={RegisterContactScreen} />
          <Stack.Screen name="VerifyEmail" component={VerifyEmailScreen} />
          <Stack.Screen name="RegisterRoles" component={RegisterRolesScreen} />
          <Stack.Screen name="RegisterVault" component={RegisterVaultScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TalentProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </TalentProvider>
    </SafeAreaProvider>
  );
}
