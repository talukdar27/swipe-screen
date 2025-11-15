# Hustlr Mobile App

A minimal React Native mobile application built with Expo for the Hustlr platform.

## Branches

**There is a main branch that will only contain the final developed project. Dev branch will be used to push features once developed. The other branches will be used to actively develop the features.**

## Tech Stack

- **React Native with Expo:** For rapid development and OTA updates.
- **TypeScript:** For type safety and better developer experience.
- **React Navigation:** For screen transitions and navigation.
- **Axios:** For HTTP API calls to the FastAPI backend.
- **NativeWind (Tailwind CSS for React Native):** For styling.
- **AsyncStorage:** For local storage.

## Setup

1. **Install Dependencies:**

   ```bash
   npm install
   ```

2. **Start the Development Server:**

   ```bash
   npx expo start
   ```

3. **Run on iOS:**

   ```bash
   npx expo start --ios
   ```

4. **Run on Android:**

   ```bash
   npx expo start --android
   ```

5. **Run on Web:**

   ```bash
   npx expo start --web
   ```

## Features

- **Authentication Flow:** Basic login and onboarding screens.
- **Project Discovery:** Swipe interface for finding projects.
- **Project Management:** View and manage projects.
- **User Profile Management:** Manage user profile and settings.
- **Real-time Updates:** Via Expo OTA.

## Development

The app uses Expo's development build for rapid development and testing. Changes can be pushed to users through Expo's OTA updates system.

## API Integration

The app connects to a FastAPI backend running at `http://localhost:8000` by default. The API base URL can be configured through the `.env` file.

## Additional Notes

- Ensure you have the Expo Go app installed on your device to run the app.
- Make sure your device and computer are on the same WiFi network for local development. 
