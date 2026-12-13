# Veloce

<p align="center">
  <img src="https://raw.githubusercontent.com/official-knightly/Veloce-MC/master/logo.png" alt="Veloce logo" width="112">
</p>

<p align="center">
  <strong>A cross-platform Minecraft launcher.</strong><br>
  Manage Minecraft installations, mod loaders, mods, modpacks, accounts, and player skins in one place.
</p>

<p align="center">
  <a href="https://github.com/official-knightly/Veloce-MC/releases/latest">Download Veloce</a> ·
  <a href="https://github.com/official-knightly/Veloce-MC/issues">Report a problem</a> ·
  <a href="https://github.com/official-knightly/Veloce-MC/discussions">Discussions</a>
</p>

---

## Downloads

Get desktop installers from the [GitHub Releases page](https://github.com/official-knightly/Veloce-MC/releases/latest).

| Platform | Package |
| --- | --- |
| Windows 10/11 (64-bit) | `.exe` installer |
| macOS | `.dmg` disk image |
| Linux | `.AppImage`, `.deb`, `.rpm` or portable archive, when included in the release |

Choose the package for your operating system from the release assets. Do not install packages intended for a different operating system.

> **Android:** This branch currently contains the launcher's mobile-responsive interface work, not a complete native Android application. There is no verified APK yet. An APK must be built from a dedicated Android project; the Electron desktop installer cannot be repackaged as an Android APK.

## Features

- **Minecraft versions:** Download and manage Minecraft versions and required files.
- **Mod loaders:** Install supported Forge, Fabric, Quilt, and OptiFine versions.
- **Multiple instances:** Keep game versions, mods, and launch settings separate.
- **Mod management:** Browse and install content from CurseForge and Modrinth.
- **Modpacks:** Import and export supported CurseForge and Modrinth modpacks.
- **Accounts:** Use supported Minecraft authentication providers, including Microsoft sign-in.
- **Player skins:** Import a skin image from your device and manage it in the launcher. Applying a skin to an online profile requires a supported, authenticated account.
- **Multiplayer:** Use the launcher's supported peer-to-peer features.
- **Desktop support:** Windows, macOS, and Linux.
- **Updates:** Check for launcher updates from within the app.

## Build from source

### Requirements

- Node.js 22.16.0 or newer
- pnpm 11.10.0
- Git

### Install dependencies

```bash
git clone https://github.com/official-knightly/Veloce-MC.git
cd Veloce-MC
pnpm install
```

### Run the launcher in development

```bash
pnpm dev:main
```

### Build the desktop launcher

```bash
pnpm build
```

See the repository's workflow files for the automated desktop packaging process.

## Mobile branch

The `mobile` branch is kept separate from `master` so mobile-specific work does not overwrite the desktop branch. Its responsive layout changes should be preserved when syncing future desktop fixes.

A native Android release still needs an Android application module, Android lifecycle/navigation and permissions integration, and a tested Gradle build. Until that work is complete and the APK is produced by CI, this repository does not offer an Android download.

## Contributing

Please open an [issue](https://github.com/official-knightly/Veloce-MC/issues) for bugs or feature requests. Pull requests should describe the changes and include relevant build or test results.

## License

This project is distributed under the [MIT License](LICENSE).
