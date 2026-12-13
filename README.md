# Veloce — Mobile Branch

<p align="center">
  <img src="https://raw.githubusercontent.com/official-knightly/Veloce-MC/master/logo.png" alt="Veloce logo" width="112">
</p>

<p align="center">
  <strong>Veloce is an open-source Minecraft launcher.</strong><br>
  This branch preserves the mobile-responsive launcher interface separately from the desktop release branch.
</p>

<p align="center">
  <a href="https://github.com/official-knightly/Veloce-MC">Source code</a> ·
  <a href="https://github.com/official-knightly/Veloce-MC/releases/latest">Desktop releases</a> ·
  <a href="https://github.com/official-knightly/Veloce-MC/issues">Report a problem</a>
</p>

---

## What this branch contains

- Mobile-responsive layout work for the Veloce launcher interface.
- The existing launcher UI and shared Minecraft launcher code.
- Mobile-specific changes that are intentionally kept off `master`.

## Android APK status

**An Android APK is not available yet.**

This branch does not currently contain a native Android application module, Gradle wrapper, Android manifest, or Android-specific implementation of the launcher's desktop services. The current mobile-responsive UI alone is not a complete Android app.

The Android build must be implemented and tested on this `mobile` branch. It needs a real Android application layer, lifecycle and navigation handling, storage and permission integration, and working connections to the launcher services. A desktop Electron `.exe` or a browser-only wrapper is not an Android launcher and must not be presented as one.

When the Android app is ready, its APK should be published as a separate mobile-branch build/release. Android build files and APK releases do not belong on `master`.

## Desktop downloads

Windows, macOS, and Linux desktop installers are built from `master`, not from this branch. Use the [latest Veloce desktop release](https://github.com/official-knightly/Veloce-MC/releases/latest) for desktop packages.

## Development

The repository uses Node.js and pnpm for the existing launcher workspace.

```bash
git clone --branch mobile https://github.com/official-knightly/Veloce-MC.git
cd Veloce-MC
pnpm install
pnpm dev:main
```

The desktop development command does not produce an Android APK. Android builds will use the dedicated Android project and Gradle workflow once that project is implemented.

## Branch separation

- `master`: Windows `.exe`, macOS `.dmg`, and Linux desktop packages.
- `mobile`: mobile-responsive UI and the future native Android app/APK.

Keep mobile-specific layout changes on `mobile`. Do not merge this branch into `master` just to publish an Android build.

## License

This project is distributed under the [MIT License](LICENSE).
