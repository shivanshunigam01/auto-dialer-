# Quick Start Guide

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npx expo start
```

3. Run on your device:
   - Press `a` for Android emulator/device
   - Press `i` for iOS simulator
   - Scan QR code with Expo Go app on your physical device

## Testing the App

1. **Upload a Lead File**:
   - Use the provided `sample-leads.csv` file
   - Or create your own Excel/CSV file with columns: `name`, `phone` (or `phone number`), and optionally `notes`

2. **Configure Settings**:
   - Set speaker mode preference
   - Select SIM (Android only)
   - Choose call mode (Normal or WhatsApp)

3. **Start Calling**:
   - Navigate to Auto Caller Dashboard
   - Use "Call Now" to dial the current lead
   - Mark leads as called or skip them
   - Track your progress

## File Format Example

Your Excel/CSV file should look like this:

```
name,phone,notes
John Doe,1234567890,Interested in product
Jane Smith,0987654321,Follow up needed
```

Or with different column names:
```
Name,Phone Number,Notes
John Doe,1234567890,Interested
Jane Smith,0987654321,Follow up
```

## Features

✅ Excel (.xlsx, .xls) and CSV file support
✅ Automatic lead parsing and import
✅ SIM selection (Android)
✅ WhatsApp deep linking
✅ Speaker mode preference
✅ Progress tracking
✅ Lead management (called, skipped, pending)
✅ Fully offline - no backend required

## Troubleshooting

- **File not parsing**: Make sure your file has `name` and `phone` columns (case-insensitive)
- **Calls not working**: Check device permissions for phone calls
- **WhatsApp not opening**: Ensure WhatsApp is installed on your device
- **SIM selection not working**: SIM selection is Android-only feature

