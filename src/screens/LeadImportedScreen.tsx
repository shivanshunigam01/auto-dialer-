import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'LeadImported'>;

const LeadImportedScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const leadCount = route.params?.leadCount || 0;

  const handleProceed = () => {
    navigation.navigate('SpeakerSetup');
  };

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={[commonStyles.content, styles.container]}>
        <View style={styles.successContainer}>
          <View style={styles.iconContainer}>
            <Ionicons name="checkmark-circle" size={80} color={colors.success} />
          </View>
          <Text style={commonStyles.title}>Lead File Imported Successfully!</Text>
          <Text style={[commonStyles.bodyText, styles.leadCount]}>
            {leadCount} {leadCount === 1 ? 'lead' : 'leads'} found and imported
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={colors.primary} />
          <Text style={[commonStyles.bodyTextSecondary, styles.infoText]}>
            Your leads are now ready. Next, configure your calling settings.
          </Text>
        </View>

        <TouchableOpacity
          style={[commonStyles.button, styles.proceedButton]}
          onPress={handleProceed}
        >
          <Text style={commonStyles.buttonText}>Proceed to Calling Setup</Text>
          <Ionicons name="arrow-forward" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    marginBottom: 24,
  },
  leadCount: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 16,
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
  proceedButton: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LeadImportedScreen;

