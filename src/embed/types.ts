// Widget configuration types for embeddable chat widget

export interface KernelWidgetConfig {
  // Required
  apiKey: string;

  // Branding
  brandName?: string | undefined;
  brandLogo?: string | undefined;
  brandColor?: string | undefined;
  accentColor?: string | undefined;
  textColor?: string | undefined;
  backgroundColor?: string | undefined;

  // Behavior
  position?: 'bottom-right' | 'bottom-left' | undefined;
  greeting?: string | undefined;
  placeholder?: string | undefined;
  systemPrompt?: string | undefined;

  // Appearance
  darkMode?: boolean | undefined;
  borderRadius?: 'sharp' | 'rounded' | 'pill' | undefined;
  headerStyle?: 'gradient' | 'solid' | 'minimal' | undefined;
  bubbleStyle?: 'rounded' | 'sharp' | 'pill' | undefined;

  // Features
  enableVoice?: boolean | undefined;
  voiceProvider?: 'native' | 'elevenlabs' | undefined;
  waveformStyle?: 'bars' | 'wave' | 'circular' | undefined;
  enableTTS?: boolean | undefined;
  ttsVoiceId?: string | undefined;
  enableKB?: boolean | undefined;
  kbDocumentIds?: string[] | undefined;

  // Voice conversation mode
  enableVoiceConversation?: boolean | undefined;
  autoListen?: boolean | undefined;
  elevenlabsAgentId?: string | undefined;
  elevenlabsVoiceId?: string | undefined;

  // Backend config (set automatically when embedding)
  supabaseUrl?: string | undefined;
  supabaseKey?: string | undefined;

  // Analytics callbacks
  onConversationStart?: (() => void) | undefined;
  onMessageSent?: ((message: string) => void) | undefined;
  onError?: ((error: Error) => void) | undefined;
}

export interface WidgetMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface WidgetState {
  isOpen: boolean;
  isLoading: boolean;
  messages: WidgetMessage[];
  sessionId: string;
  error: string | null;
}

export interface WidgetThemeValues {
  primaryColor: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string;
  borderRadius: string;
  bubbleRadius: string;
  isDark: boolean;
}

// Default configuration values
export const DEFAULT_CONFIG: Partial<KernelWidgetConfig> = {
  brandName: 'AI Assistant',
  brandColor: '#17B8D0',
  accentColor: '#00B4D8',
  textColor: '#1a1a1a',
  backgroundColor: '#ffffff',
  position: 'bottom-right',
  greeting: 'Hi! How can I help you today?',
  placeholder: 'Type your message...',
  enableVoice: false,
  voiceProvider: 'native',
  waveformStyle: 'bars',
  enableTTS: false,
  ttsVoiceId: 'EXAVITQu4vr4xnSDxMaL', // Sarah voice
  enableKB: false,
  darkMode: false,
  borderRadius: 'rounded',
  headerStyle: 'gradient',
  bubbleStyle: 'rounded',
  enableVoiceConversation: false,
  autoListen: true,
};

// Generate a unique session ID
export function generateSessionId(): string {
  return `ws_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
}

// Helper to get border radius value from config
export function getBorderRadiusValue(style?: string): string {
  switch (style) {
    case 'sharp': return '4px';
    case 'pill': return '24px';
    case 'rounded':
    default: return '12px';
  }
}

// Helper to get bubble radius value from config
export function getBubbleRadiusValue(style?: string): string {
  switch (style) {
    case 'sharp': return '4px';
    case 'pill': return '20px';
    case 'rounded':
    default: return '16px';
  }
}
