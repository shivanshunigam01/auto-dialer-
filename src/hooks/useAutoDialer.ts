import { useEffect, useRef, useState } from 'react';
import { Linking, Platform, AppState, AppStateStatus } from 'react-native';
import { useLeadStore } from '../store/leadStore';
import { useCallSettingsStore } from '../store/callSettingsStore';

export const useAutoDialer = () => {
  const { getCurrentLead, nextLead, markCalled, isPaused, togglePause } = useLeadStore();
  const { callMode, simChoice } = useCallSettingsStore();
  const [isCalling, setIsCalling] = useState(false);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);
  const callTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const makeCall = async (phoneNumber: string) => {
    try {
      // Clean the phone number - remove all non-digits
      let cleanPhone = phoneNumber.replace(/\D/g, '');
      
      // Remove leading "1" if the number is 11 digits and starts with "1" (US country code)
      // This fixes the issue where an extra "1" is being added to phone numbers
      // Example: "11234567890" becomes "1234567890"
      if (cleanPhone.length === 11 && cleanPhone.startsWith('1')) {
        cleanPhone = cleanPhone.substring(1);
      }

      let url: string;

      if (callMode === 'WHATSAPP') {
        // WhatsApp deep link format: whatsapp://send?phone=1234567890
        url = `whatsapp://send?phone=${cleanPhone}`;
      } else {
        // Normal call - use basic tel: URL to avoid SIM parameter being appended to phone number
        // Note: SIM selection will need to be done manually from the dialer
        // Some Android dialers incorrectly parse ?sim= parameter and append it to the number
        url = `tel:${cleanPhone}`;
      }

      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        setIsCalling(true);
      } else {
        console.error('Cannot open URL:', url);
      }
    } catch (error) {
      console.error('Error making call:', error);
    }
  };

  const callCurrentLead = async () => {
    const lead = getCurrentLead();
    if (lead && !lead.called && !lead.skipped) {
      await makeCall(lead.phoneNumber);
    }
  };

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (
      appStateRef.current.match(/inactive|background/) &&
      nextAppState === 'active' &&
      isCalling
    ) {
      // User returned to app, call might be completed
      setIsCalling(false);
    }
    appStateRef.current = nextAppState;
  };

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => {
      subscription.remove();
      if (callTimeoutRef.current) {
        clearTimeout(callTimeoutRef.current);
      }
    };
  }, [isCalling]);

  const openWhatsApp = async (phoneNumber: string) => {
    try {
      // Clean the phone number - remove all non-digits
      let cleanPhone = phoneNumber.replace(/\D/g, '');
      
      // Remove leading "1" if the number is 11 digits and starts with "1" (US country code)
      // This fixes the issue where an extra "1" is being added to phone numbers
      // Example: "11234567890" becomes "1234567890"
      if (cleanPhone.length === 11 && cleanPhone.startsWith('1')) {
        cleanPhone = cleanPhone.substring(1);
      }
      
      const url = `whatsapp://send?phone=${cleanPhone}`;
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        console.error('WhatsApp is not installed');
      }
    } catch (error) {
      console.error('Error opening WhatsApp:', error);
    }
  };

  return {
    callCurrentLead,
    openWhatsApp,
    isCalling,
    isPaused,
    togglePause,
  };
};

