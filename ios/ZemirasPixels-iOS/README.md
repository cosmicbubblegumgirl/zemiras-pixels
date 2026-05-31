# Zemira's Pixels iOS

Native iOS wrapper for the Zemira's Pixels educational web app.

## What it does

- Loads the bundled `WebApp` copy of Zemira's Pixels inside a native `WKWebView`.
- Falls back to `https://zemiras-pixels.vercel.app` if the bundled web files are not available.
- Keeps local progress, audio cues, speech synthesis, printable resources, the 100-game library, and the 500-card deck inside the web experience.
- Opens external web links outside the app.
- Includes a SwiftUI launch overlay and app icon assets.

## Build on Mac

1. Open `ZemirasPixels.xcodeproj` in Xcode.
2. Select the `ZemirasPixels` target.
3. Set your Apple development team under **Signing & Capabilities**.
4. Choose an iPhone simulator or real device.
5. Press **Run**.

## App Store notes

- Bundle ID: `com.quantumcupcake.zemiraspixels`
- Minimum iOS target: 16.0
- The wrapper bundles the `WebApp` folder as resources. When you update the web app, copy the latest web files into `ios/ZemirasPixels-iOS/WebApp` before building for iOS.
- For production with remote updates, deploy the web app and update `hostedURL` in `ZemirasPixelsApp.swift`.
