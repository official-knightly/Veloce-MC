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

## Download

**Get the latest version from the [GitHub Releases page](https://github.com/official-knightly/Veloce-MC/releases/latest).** Choose the installer for your operating system:

| Platform | Download |
| --- | --- |
| Windows 10/11 (64-bit) | `.exe` installer |
| macOS | `.dmg` disk image |
| Linux | `.AppImage`, `.deb`, `.rpm` or portable archive, when provided |

Open the downloaded file and follow your operating system's installation prompts. Release assets are published on the [Releases page](https://github.com/official-knightly/Veloce-MC/releases).

> **Android:** An Android APK is not currently provided by the desktop release workflow. macOS uses a `.dmg` installer, not an APK.

## Features

- **Minecraft downloads:** Install Minecraft versions and download required files.
- **Mod loaders:** Support for Forge, Fabric, Quilt, and OptiFine.
- **Multiple instances:** Keep separate game versions, mods, and launch settings.
- **Mod management:** Browse and install content from CurseForge and Modrinth.
- **Modpacks:** Import and export supported CurseForge and Modrinth modpacks.
- **Account support:** Sign in with supported Minecraft account providers, including Microsoft.
- **Player skins:** Import a skin image (`.png`) from your device, preview it, manage your skin library, and export the image. Uploading a skin to a Minecraft profile requires a supported, authenticated Minecraft account.
- **Multiplayer:** Connect with other users through the launcher's supported peer-to-peer features.
- **Cross-platform:** Desktop builds for Windows, macOS, and Linux.
- **Updates:** Check for launcher updates from within the app.

Veloce focuses on the Minecraft launcher experience. It does not include AI assistants, AI providers, or AI-powered integrations.

## Skin import

1. Download a Minecraft skin as a `.png` image.
2. Open the player skin section in Veloce.
3. Choose the local skin image and preview it.
4. Save it to your skin library or upload it to your Minecraft profile when signed in with a supported account.

Use a Minecraft-compatible skin PNG. You can keep and export your local skin image without uploading it to an account.

## Development

Veloce is built with Electron, Vue, TypeScript, and pnpm.

### Requirements

- Node.js 22.16 or later
- pnpm 11.10.0 (the repository's pinned package manager)

### Get the source

```bash
git clone https://github.com/official-knightly/Veloce-MC.git
cd Veloce-MC
pnpm install
```

### Run the launcher in development

Start the renderer and Electron main process in separate terminals:

```bash
pnpm dev:renderer
pnpm dev:main
```

### Build

```bash
pnpm build:renderer
pnpm build
```

For checks and tests:

```bash
pnpm check
pnpm test
```

## Contributing

Bug reports, suggestions, and pull requests are welcome. Please open an issue before starting a large change so the work can be discussed.

- [Issues](https://github.com/official-knightly/Veloce-MC/issues)
- [Discussions](https://github.com/official-knightly/Veloce-MC/discussions)

## License

This project is distributed under the [MIT License](LICENSE).
