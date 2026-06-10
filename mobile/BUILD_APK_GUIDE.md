# Building APK for Xizo Mobile App

## Prerequisites
1. **Node.js & npm** installed
2. **Android Studio** installed
3. **Java Development Kit (JDK)** installed
4. **Android SDK** configured

## Step 1: Setup React Native Project

```bash
# Install dependencies
cd mobile
npm install

# Link native dependencies
npx react-native link
```

## Step 2: Update API URL

In `screens/LoginScreen.js`, `screens/RegisterScreen.js`, and `screens/HomeScreen.js`, update:

```javascript
const API_URL = 'http://your-api-url:5000';
```

Replace `your-api-url` with your actual backend API URL.

## Step 3: Configure Android

### Option A: Debug APK (Testing)

```bash
# Connect Android device or start emulator
adb devices

# Run on device
npx react-native run-android
```

### Option B: Release APK (Production)

#### 1. Create keystore file

```bash
cd android/app
keytool -genkey -v -keystore xizo-key.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias xizo-key
```

Answer the prompts (password, name, etc.)

#### 2. Update `gradle.properties`

Add to `android/gradle.properties`:

```
XIZO_RELEASE_STORE_FILE=xizo-key.keystore
XIZO_RELEASE_KEY_ALIAS=xizo-key
XIZO_RELEASE_STORE_PASSWORD=your_keystore_password
XIZO_RELEASE_KEY_PASSWORD=your_key_password
```

#### 3. Update `build.gradle`

In `android/app/build.gradle`, add signing config:

```gradle
signingConfigs {
    release {
        if (project.hasProperty('XIZO_RELEASE_STORE_FILE')) {
            storeFile file(XIZO_RELEASE_STORE_FILE)
            storePassword XIZO_RELEASE_STORE_PASSWORD
            keyAlias XIZO_RELEASE_KEY_ALIAS
            keyPassword XIZO_RELEASE_KEY_PASSWORD
        }
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
    }
}
```

#### 4. Build Release APK

```bash
cd android
./gradlew assembleRelease
cd ..
```

APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

## Step 4: Install APK

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

## Alternative: Using npm scripts

```bash
# Build APK
npm run build-apk

# Build AAB (for Google Play)
npm run build-aab
```

## Troubleshooting

- **Gradle issues**: Clear cache with `./gradlew clean`
- **Port 8081 already in use**: Kill process or change port
- **Java not found**: Install JDK and set JAVA_HOME

## Upload to Google Play

1. Create Google Play Console account
2. Create app entry
3. Build AAB using `npm run build-aab`
4. Upload AAB to Play Console

## Testing the App

1. Login with test credentials
2. Request a ride
3. Check live rides
4. Test captain functionality

Enjoy building Xizo! 🚀
