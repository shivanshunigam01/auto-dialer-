import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';
import { parseFile } from '../utils/fileParser';
import { useLeadStore } from '../store/leadStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const UploadLeadScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { importLeads } = useLeadStore();
  const [isLoading, setIsLoading] = useState(false);

  const pickDocument = async () => {
    try {
      setIsLoading(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'],
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        setIsLoading(false);
        return;
      }

      const file = result.assets[0];
      if (!file.uri) {
        Alert.alert('Error', 'Failed to read file');
        setIsLoading(false);
        return;
      }

      const parsedLeads = await parseFile(file.uri, file.mimeType || undefined);
      
      if (parsedLeads.length === 0) {
        Alert.alert('No Leads Found', 'The file does not contain any valid leads. Please check the file format.');
        setIsLoading(false);
        return;
      }

      importLeads(parsedLeads);
      setIsLoading(false);
      
      navigation.navigate('LeadImported', { leadCount: parsedLeads.length });
    } catch (error) {
      console.error('Error picking document:', error);
      Alert.alert('Error', 'Failed to import leads. Please check the file format.');
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={commonStyles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="document-text-outline" size={48} color={colors.white} />
          </View>
          <Text style={commonStyles.title}>Upload Lead File</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.description]}>
            Select an Excel (.xlsx, .xls) or CSV file containing your leads.
            The file should have columns: name, phone number, and optionally notes.
          </Text>
        </View>

        <View style={styles.requirements}>
          <Text style={commonStyles.subtitle}>File Requirements:</Text>
          <View style={styles.requirementItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.success} />
            <Text style={commonStyles.bodyText}>Excel (.xlsx, .xls) or CSV format</Text>
          </View>
          <View style={styles.requirementItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.success} />
            <Text style={commonStyles.bodyText}>Columns: name, phone (or phone number)</Text>
          </View>
          <View style={styles.requirementItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.success} />
            <Text style={commonStyles.bodyText}>Optional: notes column</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[commonStyles.button, styles.uploadButton]}
          onPress={pickDocument}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <>
              <Ionicons name="cloud-upload" size={24} color={colors.white} />
              <Text style={[commonStyles.buttonText, styles.uploadButtonText]}>
                Choose File
              </Text>
            </>
          )}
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
    paddingHorizontal: 16,
  },
  requirements: {
    ...commonStyles.card,
    marginBottom: 24,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
  },
  uploadButton: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 'auto',
  },
  uploadButtonText: {
    marginLeft: 4,
  },
});

export default UploadLeadScreen;

