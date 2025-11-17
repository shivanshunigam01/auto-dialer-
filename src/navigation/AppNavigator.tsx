import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';

// Screens
import HomeScreen from '../screens/HomeScreen';
import UploadLeadScreen from '../screens/UploadLeadScreen';
import LeadImportedScreen from '../screens/LeadImportedScreen';
import SpeakerSetupScreen from '../screens/SpeakerSetupScreen';
import SimSelectionScreen from '../screens/SimSelectionScreen';
import CallPreferenceScreen from '../screens/CallPreferenceScreen';
import AutoCallerDashboardScreen from '../screens/AutoCallerDashboardScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'ZENTROVERSE' }}
      />
      <Stack.Screen
        name="UploadLead"
        component={UploadLeadScreen}
        options={{ title: 'Upload Lead File' }}
      />
      <Stack.Screen
        name="LeadImported"
        component={LeadImportedScreen}
        options={{ title: 'Import Success' }}
      />
      <Stack.Screen
        name="SpeakerSetup"
        component={SpeakerSetupScreen}
        options={{ title: 'Speaker Setup' }}
      />
      <Stack.Screen
        name="SimSelection"
        component={SimSelectionScreen}
        options={{ title: 'SIM Selection' }}
      />
      <Stack.Screen
        name="CallPreference"
        component={CallPreferenceScreen}
        options={{ title: 'Call Preference' }}
      />
      <Stack.Screen
        name="AutoCallerDashboard"
        component={AutoCallerDashboardScreen}
        options={{ title: 'Auto Caller', headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  );
};

