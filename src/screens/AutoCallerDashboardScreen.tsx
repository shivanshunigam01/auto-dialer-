import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/common';
import { useLeadStore } from '../store/leadStore';
import { useCallSettingsStore } from '../store/callSettingsStore';
import { useAutoDialer } from '../hooks/useAutoDialer';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AutoCallerDashboardScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const {
    leads,
    currentLeadIndex,
    getCurrentLead,
    markCalled,
    skipLead,
    nextLead,
    isPaused,
    togglePause,
  } = useLeadStore();
  const { callMode } = useCallSettingsStore();
  const { callCurrentLead, openWhatsApp, isCalling } = useAutoDialer();
  const [showCallCompletedModal, setShowCallCompletedModal] = useState(false);
  const [showLeadDetails, setShowLeadDetails] = useState(false);
  const hasAutoCalledRef = React.useRef<boolean>(false);
  const autoCallTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const currentLead = getCurrentLead();
  const remainingLeads = leads.filter(l => !l.called && !l.skipped);
  const progress = leads.length > 0 ? ((leads.length - remainingLeads.length) / leads.length) * 100 : 0;

  // Auto-call immediately when screen is focused (when Start Auto Call button is pressed)
  useFocusEffect(
    React.useCallback(() => {
      // Reset the flag when screen is focused
      hasAutoCalledRef.current = false;
      
      // Immediately call the current lead when screen loads
      if (currentLead && !currentLead.called && !currentLead.skipped && !isPaused && !isCalling && !hasAutoCalledRef.current) {
        // Minimal delay just to ensure React has rendered
        autoCallTimeoutRef.current = setTimeout(() => {
          callCurrentLead();
          hasAutoCalledRef.current = true;
        }, 100);
      }

      return () => {
        if (autoCallTimeoutRef.current) {
          clearTimeout(autoCallTimeoutRef.current);
        }
      };
    }, [currentLead, isPaused, isCalling, callCurrentLead])
  );

  // Auto-call when current lead changes (after marking as called or skipping)
  useEffect(() => {
    // Clear any existing timeout
    if (autoCallTimeoutRef.current) {
      clearTimeout(autoCallTimeoutRef.current);
    }

    // Only auto-call if we've already made the initial call (screen has loaded)
    if (hasAutoCalledRef.current && currentLead && !currentLead.called && !currentLead.skipped && !isPaused && !isCalling) {
      // Immediate call for next lead
      autoCallTimeoutRef.current = setTimeout(() => {
        callCurrentLead();
      }, 100);
    }

    return () => {
      if (autoCallTimeoutRef.current) {
        clearTimeout(autoCallTimeoutRef.current);
      }
    };
  }, [currentLeadIndex, isPaused, isCalling, currentLead, callCurrentLead]);

  const handleCallNow = async () => {
    if (!currentLead) return;
    await callCurrentLead();
  };

  const handleSkip = () => {
    skipLead();
    if (currentLeadIndex < leads.length - 1) {
      nextLead();
    }
  };

  const handleMarkCalled = () => {
    markCalled();
    setShowCallCompletedModal(false);
    if (currentLeadIndex < leads.length - 1) {
      nextLead();
      // Auto-call will be triggered by the useEffect when currentLeadIndex changes
    } else {
      Alert.alert('Complete', 'All leads have been processed!');
    }
  };

  const handleOpenWhatsApp = async () => {
    if (!currentLead) return;
    await openWhatsApp(currentLead.phoneNumber);
  };

  const handleNextLead = () => {
    if (currentLeadIndex < leads.length - 1) {
      nextLead();
    } else {
      Alert.alert('Complete', 'All leads have been processed!');
    }
  };

  if (leads.length === 0) {
    return (
      <SafeAreaView style={commonStyles.safeArea}>
        <View style={[commonStyles.content, styles.emptyContainer]}>
          <Ionicons name="document-outline" size={64} color={colors.textSecondary} />
          <Text style={commonStyles.title}>No Leads Found</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.emptyText]}>
            Please upload a lead file first
          </Text>
          <TouchableOpacity
            style={[commonStyles.button, styles.uploadButton]}
            onPress={() => navigation.navigate('UploadLead')}
          >
            <Text style={commonStyles.buttonText}>Upload Leads</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (remainingLeads.length === 0) {
    return (
      <SafeAreaView style={commonStyles.safeArea}>
        <View style={[commonStyles.content, styles.emptyContainer]}>
          <Ionicons name="checkmark-circle" size={64} color={colors.success} />
          <Text style={commonStyles.title}>All Done!</Text>
          <Text style={[commonStyles.bodyTextSecondary, styles.emptyText]}>
            All leads have been processed
          </Text>
          <TouchableOpacity
            style={[commonStyles.button, styles.uploadButton]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={commonStyles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={commonStyles.safeArea}>
      <View style={commonStyles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={commonStyles.title}>Auto Caller</Text>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={[commonStyles.subtitle, styles.progressTitle]}>Progress</Text>
            <Text style={styles.progressText}>
              {leads.length - remainingLeads.length} / {leads.length}
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={[commonStyles.bodyTextSecondary, styles.progressSubtext]}>
            {remainingLeads.length} leads remaining
          </Text>
        </View>

        {/* Current Lead Card */}
        {currentLead && (
          <View style={styles.currentLeadCard}>
            <View style={styles.leadHeader}>
              <View style={styles.leadIconContainer}>
                <Ionicons name="person" size={28} color={colors.white} />
              </View>
              <View style={styles.leadInfo}>
                <Text style={[commonStyles.subtitle, styles.leadName]}>{currentLead.name}</Text>
                <Text style={styles.phoneNumber}>{currentLead.phoneNumber}</Text>
                {currentLead.notes && (
                  <Text style={[commonStyles.bodyTextSecondary, styles.leadNotes]}>{currentLead.notes}</Text>
                )}
              </View>
            </View>

            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() => setShowLeadDetails(true)}
            >
              <Text style={styles.detailsButtonText}>View Details</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[commonStyles.button, styles.callButton]}
            onPress={handleCallNow}
            disabled={isCalling || isPaused}
          >
            <Ionicons name="call" size={24} color={colors.white} />
            <Text style={[commonStyles.buttonText, styles.buttonTextWithIcon]}>
              Call Now
            </Text>
          </TouchableOpacity>

          <View style={styles.secondaryActions}>
            <TouchableOpacity
              style={[commonStyles.button, commonStyles.buttonOutline, styles.actionButton]}
              onPress={handleSkip}
            >
              <Ionicons name="skip-forward" size={20} color={colors.primary} />
              <Text style={[commonStyles.buttonOutlineText, styles.actionButtonText]}>
                Skip
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[commonStyles.button, commonStyles.buttonOutline, styles.actionButton]}
              onPress={handleOpenWhatsApp}
            >
              <Ionicons name="logo-whatsapp" size={20} color={colors.primary} />
              <Text style={[commonStyles.buttonOutlineText, styles.actionButtonText]}>
                WhatsApp
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[commonStyles.button, commonStyles.buttonOutline, styles.actionButton]}
              onPress={togglePause}
            >
              <Ionicons
                name={isPaused ? 'play' : 'pause'}
                size={20}
                color={colors.primary}
              />
              <Text style={[commonStyles.buttonOutlineText, styles.actionButtonText]}>
                {isPaused ? 'Resume' : 'Pause'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[commonStyles.button, styles.markCalledButton]}
            onPress={() => setShowCallCompletedModal(true)}
          >
            <Ionicons name="checkmark-circle" size={24} color={colors.white} />
            <Text style={[commonStyles.buttonText, styles.buttonTextWithIcon]}>
              Mark as Called
            </Text>
          </TouchableOpacity>
        </View>

        {/* Call Completed Modal */}
        <Modal
          visible={showCallCompletedModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowCallCompletedModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={commonStyles.title}>Call Completed?</Text>
              <Text style={[commonStyles.bodyText, styles.modalText]}>
                Did you complete the call with {currentLead?.name}?
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[commonStyles.button, commonStyles.buttonSecondary, styles.modalButton]}
                  onPress={() => setShowCallCompletedModal(false)}
                >
                  <Text style={commonStyles.buttonSecondaryText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[commonStyles.button, styles.modalButton]}
                  onPress={handleMarkCalled}
                >
                  <Text style={commonStyles.buttonText}>Yes, Mark as Called</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Lead Details Modal */}
        <Modal
          visible={showLeadDetails}
          transparent
          animationType="slide"
          onRequestClose={() => setShowLeadDetails(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={commonStyles.title}>Lead Details</Text>
                <TouchableOpacity onPress={() => setShowLeadDetails(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>
              {currentLead && (
                <ScrollView style={styles.detailsContent}>
                  <View style={styles.detailRow}>
                    <Text style={commonStyles.subtitle}>Name:</Text>
                    <Text style={commonStyles.bodyText}>{currentLead.name}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={commonStyles.subtitle}>Phone:</Text>
                    <Text style={commonStyles.bodyText}>{currentLead.phoneNumber}</Text>
                  </View>
                  {currentLead.notes && (
                    <View style={styles.detailRow}>
                      <Text style={commonStyles.subtitle}>Notes:</Text>
                      <Text style={commonStyles.bodyText}>{currentLead.notes}</Text>
                    </View>
                  )}
                  <View style={styles.detailRow}>
                    <Text style={commonStyles.subtitle}>Status:</Text>
                    <Text style={commonStyles.bodyText}>
                      {currentLead.called ? 'Called' : currentLead.skipped ? 'Skipped' : 'Pending'}
                    </Text>
                  </View>
                </ScrollView>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  uploadButton: {
    minWidth: 200,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButton: {
    marginRight: 16,
  },
  progressCard: {
    ...commonStyles.card,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    color: colors.text,
  },
  progressText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  progressSubtext: {
    marginTop: 4,
  },
  progressBar: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  currentLeadCard: {
    ...commonStyles.card,
    marginBottom: 24,
  },
  leadHeader: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  leadIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  leadInfo: {
    flex: 1,
  },
  leadName: {
    marginBottom: 4,
  },
  phoneNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 6,
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  leadNotes: {
    marginTop: 4,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailsButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  actions: {
    gap: 16,
    marginTop: 'auto',
  },
  callButton: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonTextWithIcon: {
    marginLeft: 4,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 12,
  },
  actionButtonText: {
    fontSize: 14,
  },
  markCalledButton: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.success,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalText: {
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
  },
  detailsContent: {
    maxHeight: 300,
  },
  detailRow: {
    marginBottom: 16,
  },
});

export default AutoCallerDashboardScreen;

