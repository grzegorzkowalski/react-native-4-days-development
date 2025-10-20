# Platform Logo Select

**Objective:** Learn to detect the current platform and display platform-specific content.

## Task:

1. Check which platform the user is currently using the app on (`android`, `ios`, or `web`).

2. Depending on the platform currently in use, display its logo as the app background.

3. Use the `ImageBackground` component for this purpose.

## Requirements:

- Import and use `Platform` from `react-native` to detect the platform
- Prepare three different logo images (Android, iOS, Web)
- Use `ImageBackground` as the root component
- Display the appropriate logo based on the detected platform

## Steps:

1. Import required components:
```javascript
   import { Platform, ImageBackground } from 'react-native';
```

2. Detect the platform using `Platform.OS`

3. Use conditional rendering to select the appropriate logo

4. Wrap your app content in `ImageBackground`

## Bonus:

- Add platform-specific styling
- Display the platform name as text
- Add different color schemes for each platform

---

# Input and Pattern Matching

**Objective:** Practice pattern matching with user input and conditional logic.

## Task:

1. Use pattern matching techniques you know to solve the following task.

2. Write a function that accepts 2 parameters (data comes from two separate inputs):
   - `name` - e.g., "Alice"
   - `month` - e.g., "january"

3. The function should return:
```
   if month is december, january, february: "[Name] rides a sled"
   if month is march, april, may: "[Name] walks through puddles"
   if month is june, july, august: "[Name] sunbathes"
   if month is september, october, november: "[Name] collects leaves"
```

4. Add protection in the function that allows entering the month in lowercase or uppercase letters. If the month is "another word", the function should return "[Name] is learning JS".

5. Call the function by pressing the appropriate element and passing variables to it: your name and any month.

6. Display the information returned from the function in your application.

## Requirements:

- Create two `TextInput` components (one for name, one for month)
- Create a function with pattern matching logic
- Handle case-insensitive input (convert to lowercase or uppercase)
- Provide a default case for invalid months
- Add a `Button` to trigger the function
- Display the result in a `Text` component

## Example Structure:
```javascript
function getSeasonActivity(name, month) {
  // Convert month to lowercase for comparison
  const monthLower = month.toLowerCase();
  
  // Pattern matching logic here
  switch (monthLower) {
    case 'december':
    case 'january':
    case 'february':
      return `${name} rides a sled`;
    // ... other cases
    default:
      return `${name} is learning JS`;
  }
}
```

## Bonus:

- Add input validation (check if name is not empty)
- Style the result text with different colors for each season
- Add icons representing each season
- Create a dropdown/picker for month selection instead of text input
- Add Polish and English language support for month names

---

**Good luck with your exercises!** 🎯

# React Native Expo API Testing Exercises

## Prerequisites

Before starting these exercises, make sure you have:
- Expo CLI installed and configured
- A physical device or emulator/simulator running
- Internet connection for installing packages

---

## Exercise 1: Camera API - Photo Capture App

**Objective:** Learn to use the Expo Camera API to capture photos and display them.

### Task:
1. Install the required package:
```bash
   npx expo install expo-camera
```

2. Create a component `CameraExample.tsx` that:
   - Requests camera permissions from the user
   - Displays a camera preview on the screen
   - Shows a "Take Photo" button
   - Captures a photo when the button is pressed
   - Displays the captured photo below the camera preview

### Requirements:
- Handle permission denied scenarios gracefully
- Show loading state while requesting permissions
- Display the photo URI or the actual image after capture
- Add a "Retake" button to capture a new photo

### Bonus:
- Add a toggle to switch between front and back cameras
- Save the captured photo to the device's media library

---

## Exercise 2: Audio API - Voice Recorder

**Objective:** Practice recording and playing audio using Expo AV.

### Task:
1. Install the required package:
```bash
   npx expo install expo-av
```

2. Create a component `AudioExample.tsx` that:
   - Requests audio recording permissions
   - Has a "Start Recording" button
   - Has a "Stop Recording" button
   - Displays recording duration while recording
   - Saves the recording when stopped
   - Has a "Play Recording" button to playback the audio
   - Has a "Pause" and "Stop" button for playback control

### Requirements:
- Show recording status (recording, stopped, playing)
- Display recording duration in MM:SS format
- Handle permission errors appropriately
- Show playback progress

### Bonus:
- Add a volume slider for playback
- Display a list of all recorded audios
- Add delete functionality for recordings

---

## Exercise 3: Vibration API - Haptic Feedback

**Objective:** Implement different vibration patterns and haptic feedback.

### Task:
1. Install the required package:
```bash
   npx expo install expo-haptics
```

2. Create a component `VibrationExample.tsx` that includes:
   - A button for "Light Impact" haptic feedback
   - A button for "Medium Impact" haptic feedback
   - A button for "Heavy Impact" haptic feedback
   - A button for "Success" notification feedback
   - A button for "Warning" notification feedback
   - A button for "Error" notification feedback
   - A button for custom vibration pattern (e.g., SOS pattern)

### Requirements:
- Each button should trigger its respective haptic feedback
- Display a label showing which feedback was triggered
- Add a toggle to enable/disable haptics

### Bonus:
- Create a rhythm game that uses haptic feedback for beats
- Implement a custom vibration pattern creator

---

## Exercise 4: Sensors API - Motion Detector

**Objective:** Access device sensors like accelerometer, gyroscope, and magnetometer.

### Task:
1. Install the required package:
```bash
   npx expo install expo-sensors
```

2. Create a component `SensorsExample.tsx` that:
   - Displays real-time accelerometer data (x, y, z axes)
   - Displays real-time gyroscope data
   - Shows device orientation
   - Detects when the device is shaken
   - Has toggle buttons to start/stop sensor monitoring

### Requirements:
- Update sensor data at least 5 times per second
- Display data in a readable format with labels
- Show a visual indicator when shake is detected
- Clean up sensor listeners when component unmounts

### Bonus:
- Create a level/bubble tool using accelerometer
- Build a step counter using accelerometer data
- Visualize sensor data with animated bars or graphs

---

## Exercise 5: Location API - GPS Tracker

**Objective:** Access device location and track user movement.

### Task:
1. Install the required package:
```bash
   npx expo install expo-location
```

2. Create a component `LocationExample.tsx` that:
   - Requests location permissions (foreground)
   - Displays current latitude and longitude
   - Shows current address (reverse geocoding)
   - Displays altitude and accuracy
   - Shows current speed (if moving)
   - Has a "Refresh Location" button

### Requirements:
- Handle all permission states (granted, denied, restricted)
- Show loading state while fetching location
- Display location accuracy
- Format coordinates to 6 decimal places

### Bonus:
- Implement background location tracking
- Calculate and display distance traveled
- Show location on a map using `react-native-maps`
- Add geocoding (convert address to coordinates)

---

## Exercise 6: Battery API - Power Monitor

**Objective:** Monitor device battery level and charging status.

### Task:
1. Install the required package:
```bash
   npx expo install expo-battery
```

2. Create a component `BatteryExample.tsx` that:
   - Displays current battery level as a percentage
   - Shows battery charging status (charging/not charging)
   - Displays battery state (full, charging, unplugged)
   - Shows if low power mode is enabled
   - Updates in real-time when battery status changes

### Requirements:
- Display battery level with a visual indicator (progress bar or battery icon)
- Use different colors for different battery levels:
   - Green: > 50%
   - Yellow: 20-50%
   - Red: < 20%
- Show an icon or text when device is charging

### Bonus:
- Send a notification when battery is low
- Calculate estimated time to full charge
- Track battery drain rate
- Create a battery health history graph

---

## Exercise 7: Brightness API - Screen Control

**Objective:** Control and monitor screen brightness.

### Task:
1. Install the required package:
```bash
   npx expo install expo-brightness
```

2. Create a component `BrightnessExample.tsx` that:
   - Displays current screen brightness level (0-1)
   - Has a slider to adjust screen brightness
   - Shows current system brightness
   - Has preset buttons:
      - "Dim" (25% brightness)
      - "Medium" (50% brightness)
      - "Bright" (75% brightness)
      - "Max" (100% brightness)
   - Has a "Reset to System" button

### Requirements:
- Request system brightness permissions
- Display brightness as a percentage
- Smooth slider control for brightness adjustment
- Restore original brightness when component unmounts

### Bonus:
- Implement auto-brightness toggle
- Create a night mode that sets brightness to minimum
- Add a brightness scheduler (e.g., dim at night)
- Show a preview of how the screen looks at different brightness levels

---

## Exercise 8: Combined API Challenge - Environment Monitor

**Objective:** Combine multiple APIs into a comprehensive monitoring app.

### Task:
Create a dashboard component `EnvironmentDashboard.tsx` that displays:
- Current location (latitude, longitude, address)
- Device orientation (from sensors)
- Battery level and charging status
- Current brightness level
- A button to take a photo with timestamp and location
- A button to record an audio note
- Haptic feedback on all button presses

### Requirements:
- Clean, organized UI with sections for each API
- Handle all permissions appropriately
- Update data in real-time where applicable
- Store captured photos and audio with metadata (location, time, battery level)

### Bonus:
- Export all data as JSON
- Create a timeline view of captured media
- Add data visualization (charts for sensor data)
- Implement offline storage using AsyncStorage

---

## Testing Guidelines

For each exercise:
1. Test on a physical device when possible (some features don't work on simulators)
2. Handle all permission scenarios (granted, denied, never ask again)
3. Test edge cases (e.g., no GPS signal, camera in use by another app)
4. Implement proper error handling and user feedback
5. Clean up resources (listeners, intervals) when components unmount

## Useful Resources

- [Expo Camera Documentation](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo AV Documentation](https://docs.expo.dev/versions/latest/sdk/av/)
- [Expo Haptics Documentation](https://docs.expo.dev/versions/latest/sdk/haptics/)
- [Expo Sensors Documentation](https://docs.expo.dev/versions/latest/sdk/sensors/)
- [Expo Location Documentation](https://docs.expo.dev/versions/latest/sdk/location/)
- [Expo Battery Documentation](https://docs.expo.dev/versions/latest/sdk/battery/)
- [Expo Brightness Documentation](https://docs.expo.dev/versions/latest/sdk/brightness/)

---

**Good luck building with Expo APIs!** 📱🚀