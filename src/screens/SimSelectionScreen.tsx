import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';
import { useCallSettingsStore } from '../store/callSettingsStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SimSelectionScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { simChoice, setSim } = useCallSettingsStore();

  const handleNext = () => {
    navigation.navigate('CallPreference');
  };

  const handleSimSelect = (sim: 'SIM1' | 'SIM2') => {
    setSim(sim);
  };

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={commonStyles.content}>
        <View style={styles.header}>
          <Ionicons name="phone-portrait-outline" size={64} color={colors.primary} />
          <Text style={commonStyles.title}>Select SIM</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.description]}>
            Select SIM for auto calling
          </Text>
        </View>

        {Platform.OS === 'android' ? (
          <View style={styles.simOptions}>
            <TouchableOpacity
              style={[
                styles.simCard,
                simChoice === 'SIM1' && styles.simCardSelected,
              ]}
              onPress={() => handleSimSelect('SIM1')}
            >
              <View style={styles.simCardHeader}>
                <Ionicons
                  name={simChoice === 'SIM1' ? 'radio-button-on' : 'radio-button-off'}
                  size={24}
                  color={simChoice === 'SIM1' ? colors.primary : colors.textSecondary}
                />
                <Text style={[
                  commonStyles.subtitle,
                  simChoice === 'SIM1' && styles.simCardTitleSelected,
                ]}>
                  SIM 1
                </Text>
              </View>
              <Text style={commonStyles.bodyTextSecondary}>
                Primary SIM card
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.simCard,
                simChoice === 'SIM2' && styles.simCardSelected,
              ]}
              onPress={() => handleSimSelect('SIM2')}
            >
              <View style={styles.simCardHeader}>
                <Ionicons
                  name={simChoice === 'SIM2' ? 'radio-button-on' : 'radio-button-off'}
                  size={24}
                  color={simChoice === 'SIM2' ? colors.primary : colors.textSecondary}
                />
                <Text style={[
                  commonStyles.subtitle,
                  simChoice === 'SIM2' && styles.simCardTitleSelected,
                ]}>
                  SIM 2
                </Text>
              </View>
              <Text style={commonStyles.bodyTextSecondary}>
                Secondary SIM card
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color={colors.primary} />
            <Text style={[commonStyles.bodyTextSecondary, styles.infoText]}>
              SIM selection is only available on Android devices. On iOS, the default SIM will be used.
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[commonStyles.button, styles.nextButton]}
          onPress={handleNext}
        >
          <Text style={commonStyles.buttonText}>Next: Call Preference</Text>
          <Ionicons name="arrow-forward" size={24} color={colors.white} />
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
  description: {
    textAlign: 'center',
    marginTop: 16,
  },
  simOptions: {
    gap: 16,
    marginBottom: 24,
  },
  simCard: {
    ...commonStyles.card,
    borderWidth: 2,
    borderColor: colors.border,
  },
  simCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + '10',
  },
  simCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  simCardTitleSelected: {
    color: colors.primary,
  },
  infoCard: {
    ...commonStyles.card,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
  },
  nextButton: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
});

export default SimSelectionScreen;

