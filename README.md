# Auto Dialer - React Native + Expo MVP

A complete React Native application for managing leads and automating phone calls using Expo SDK 54, TypeScript, and Zustand.

## Features

- 📄 **Excel/CSV File Upload**: Import leads from Excel or CSV files
- 📞 **Auto Calling**: Automatically dial leads with SIM selection support
- 💬 **WhatsApp Integration**: Deep link to WhatsApp for calling
- 🔊 **Speaker Mode**: Configure speaker mode preferences
- 📱 **SIM Selection**: Choose between SIM 1 and SIM 2 (Android)
- 📊 **Lead Management**: Track called, skipped, and pending leads
- 🎨 **Modern UI**: Beautiful, clean interface with Expo Vector Icons

## Tech Stack

- React Native 0.81.5
- Expo ~54.0.0
- TypeScript (strict mode)
- Zustand (state management)
- React Navigation (native-stack)
- React Hook Form + Zod
- Expo Document Picker
- Expo File System
- SheetJS (xlsx) for Excel parsing

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npx expo start
```

3. Run on your device:
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app

## Project Structure

```
src/
├── constants/       # Color constants
├── hooks/          # Custom hooks (useAutoDialer)
├── navigation/     # Navigation setup
├── screens/        # All app screens
├── store/          # Zustand stores
├── styles/         # Common styles
├── types/          # TypeScript types
└── utils/          # Utility functions (file parser)
```

## Usage

1. **Upload Lead File**: Navigate to "Upload Lead File" and select an Excel or CSV file
2. **Configure Settings**: Set up speaker mode, SIM selection, and call preference
3. **Start Auto Calling**: Use the dashboard to manage and call leads
4. **Track Progress**: Monitor your calling progress with the built-in progress tracker

## File Format

Your Excel/CSV file should contain:
- `name` or `Name` column (required)
- `phone` or `phone number` or `Phone Number` column (required)
- `notes` or `Notes` column (optional)

## Notes

- All data is stored locally using Zustand (no backend)
- SIM selection is Android-only
- WhatsApp calling requires WhatsApp to be installed
- Speaker mode preference is saved but actual activation depends on OS restrictions

## License

MIT

