export interface Lead {
  id: string;
  name: string;
  phoneNumber: string;
  notes?: string;
  called: boolean;
  skipped: boolean;
  calledAt?: Date;
}

export type SimChoice = "SIM1" | "SIM2";
export type CallMode = "NORMAL" | "WHATSAPP";

export interface CallSettings {
  useSpeaker: boolean;
  simChoice: SimChoice;
  callMode: CallMode;
}

export type RootStackParamList = {
  Home: undefined;
  UploadLead: undefined;
  LeadImported: { leadCount: number };
  SpeakerSetup: undefined;
  SimSelection: undefined;
  CallPreference: undefined;
  AutoCallerDashboard: undefined;
};

