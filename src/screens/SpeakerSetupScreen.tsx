import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';
import { useCallSettingsStore } from '../store/callSettingsStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SpeakerSetupScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { useSpeaker, setSpeaker } = useCallSettingsStore();

  const handleNext = () => {
    navigation.navigate('SimSelection');
  };

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={commonStyles.content}>
        <View style={styles.header}>
          <Ionicons name="volume-high-outline" size={64} color={colors.primary} />
          <Text style={commonStyles.title}>Speaker Mode</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.description]}>
            Do you want calls to auto-start in speaker mode?
          </Text>
        </View>

        <View style={styles.toggleCard}>
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Ionicons name="volume-high" size={24} color={colors.primary} />
              <Text style={[commonStyles.subtitle, styles.toggleLabel]}>
                Enable Speaker Mode
              </Text>
            </View>
            <Switch
              value={useSpeaker}
              onValueChange={setSpeaker}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={colors.white}
            />
          </View>
          <Text style={[commonStyles.bodyTextSecondary, styles.toggleDescription]}>
            When enabled, calls will attempt to start in speaker mode. Note: Some devices may require manual activation.
          </Text>
        </View>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={20} color={colors.textSecondary} />
          <Text style={[commonStyles.bodyTextSecondary, styles.noteText]}>
            Speaker mode preference is saved. The actual speaker activation depends on your device's OS restrictions.
          </Text>
        </View>

        <TouchableOpacity
          style={[commonStyles.button, styles.nextButton]}
          onPress={handleNext}
        >
          <Text style={commonStyles.buttonText}>Next: Select SIM</Text>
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
    paddingHorizontal: 16,
  },
  toggleCard: {
    ...commonStyles.card,
    marginBottom: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  toggleLabel: {
    margin: 0,
  },
  toggleDescription: {
    marginTop: 8,
    paddingLeft: 36,
  },
  noteCard: {
    ...commonStyles.card,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  noteText: {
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

export default SpeakerSetupScreen;

