import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';
import { useLeadStore } from '../store/leadStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { leads } = useLeadStore();

  const hasLeads = leads.length > 0;

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={commonStyles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="call" size={72} color={colors.white} />
          </View>
          <Text style={commonStyles.title}>ZENTROVERSE</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.subtitle]}>
            Manage leads and automate your calling process
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[commonStyles.button, styles.button]}
            onPress={() => navigation.navigate('UploadLead')}
          >
            <Ionicons name="cloud-upload-outline" size={24} color={colors.white} />
            <Text style={[commonStyles.buttonText, styles.buttonTextWithIcon]}>
              Upload Lead File
            </Text>
          </TouchableOpacity>

          {hasLeads && (
            <>
              <TouchableOpacity
                style={[commonStyles.button, commonStyles.buttonOutline, styles.button]}
                onPress={() => navigation.navigate('AutoCallerDashboard')}
              >
                <Ionicons name="play-circle-outline" size={24} color={colors.primary} />
                <Text style={[commonStyles.buttonOutlineText, styles.buttonTextWithIcon]}>
                  Start Auto Calling
                </Text>
              </TouchableOpacity>

              <View style={styles.statsCard}>
                <Text style={[commonStyles.subtitle, styles.statsTitle]}>Leads Status</Text>
                <Text style={[commonStyles.bodyText, styles.statsText]}>
                  Total Leads: {leads.length}
                </Text>
                <Text style={[commonStyles.bodyText, styles.statsText]}>
                  Called: {leads.filter(l => l.called).length}
                </Text>
                <Text style={[commonStyles.bodyText, styles.statsText]}>
                  Remaining: {leads.filter(l => !l.called && !l.skipped).length}
                </Text>
              </View>
            </>
          )}

          <TouchableOpacity
            style={[commonStyles.button, commonStyles.buttonSecondary, styles.button]}
            onPress={() => navigation.navigate('SpeakerSetup')}
          >
            <Ionicons name="settings-outline" size={24} color={colors.primary} />
            <Text style={[commonStyles.buttonSecondaryText, styles.buttonTextWithIcon]}>
              Call Settings
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 48,
    marginTop: 20,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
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
  subtitle: {
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 20,
    fontSize: 16,
  },
  actions: {
    gap: 16,
  },
  button: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonTextWithIcon: {
    marginLeft: 4,
  },
  statsCard: {
    ...commonStyles.card,
    marginTop: 8,
    backgroundColor: colors.primary,
    borderWidth: 0,
  },
  statsTitle: {
    color: colors.white,
    marginBottom: 12,
  },
  statsText: {
    color: colors.white,
    opacity: 0.9,
    marginBottom: 4,
  },
});

export default HomeScreen;

