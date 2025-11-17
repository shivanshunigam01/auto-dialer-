import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';
import { useCallSettingsStore } from '../store/callSettingsStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CallPreferenceScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { callMode, setCallMode } = useCallSettingsStore();

  const handleNext = () => {
    navigation.navigate('AutoCallerDashboard');
  };

  const handleModeSelect = (mode: 'NORMAL' | 'WHATSAPP') => {
    setCallMode(mode);
  };

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={commonStyles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="call-outline" size={48} color={colors.white} />
          </View>
          <Text style={commonStyles.title}>Call Preference</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.description]}>
            Choose how you want to make calls
          </Text>
        </View>

        <View style={styles.options}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              callMode === 'NORMAL' && styles.optionCardSelected,
            ]}
            onPress={() => handleModeSelect('NORMAL')}
          >
            <View style={styles.optionHeader}>
              <Ionicons
                name={callMode === 'NORMAL' ? 'radio-button-on' : 'radio-button-off'}
                size={24}
                color={callMode === 'NORMAL' ? colors.primary : colors.textSecondary}
              />
              <Ionicons name="call" size={32} color={callMode === 'NORMAL' ? colors.primary : colors.textSecondary} />
              <Text style={[
                commonStyles.subtitle,
                callMode === 'NORMAL' && styles.optionTitleSelected,
              ]}>
                Normal Mobile Call
              </Text>
            </View>
            <Text style={commonStyles.bodyTextSecondary}>
              Make calls using your phone's dialer
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              callMode === 'WHATSAPP' && styles.optionCardSelected,
            ]}
            onPress={() => handleModeSelect('WHATSAPP')}
          >
            <View style={styles.optionHeader}>
              <Ionicons
                name={callMode === 'WHATSAPP' ? 'radio-button-on' : 'radio-button-off'}
                size={24}
                color={callMode === 'WHATSAPP' ? colors.primary : colors.textSecondary}
              />
              <Ionicons name="logo-whatsapp" size={32} color={callMode === 'WHATSAPP' ? colors.primary : colors.textSecondary} />
              <Text style={[
                commonStyles.subtitle,
                callMode === 'WHATSAPP' && styles.optionTitleSelected,
              ]}>
                WhatsApp Call
              </Text>
            </View>
            <Text style={commonStyles.bodyTextSecondary}>
              Make calls using WhatsApp (requires WhatsApp installed)
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[commonStyles.button, styles.startButton]}
          onPress={handleNext}
        >
          <Text style={commonStyles.buttonText}>Start Auto Calling</Text>
          <Ionicons name="play" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  description: {
    textAlign: 'center',
    marginTop: 16,
  },
  options: {
    gap: 16,
    marginBottom: 24,
  },
  optionCard: {
    ...commonStyles.card,
    borderWidth: 2,
    borderColor: colors.border,
  },
  optionCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + '10',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  optionTitleSelected: {
    color: colors.primary,
  },
  startButton: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
});

export default CallPreferenceScreen;

