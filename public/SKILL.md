---
name: beamlink
description: Install BeamLink on a Mac, check its state, and help the user pair an Android phone so the phone can view and control the Mac's screen. Use when asked to install, set up, check, pair, update or uninstall BeamLink.
---

# BeamLink

BeamLink lets an Android phone view and control a Mac's screen over a direct,
encrypted connection on the same network or Tailscale. No account, no cloud.
Website: https://getbeamlink.com

## Rules

- The user must do three things themselves: turn on macOS privacy permissions,
  scan the pairing QR code, and approve the phone if the Mac asks. Never toggle
  privacy settings, edit TCC databases, or click approval dialogs for them.
- Never read, print or copy files under `~/Library/Application Support/BeamLink`
  other than through the `status` command below. They hold pairing keys.
- Ask before uninstalling or deleting any BeamLink data.

## 1. Check the Mac

```bash
sw_vers -productVersion   # must be 14.0 or later
uname -m                  # must be arm64 (Apple Silicon)
```

If either check fails, stop and tell the user BeamLink needs an Apple Silicon
Mac with macOS 14 or later.

## 2. Install

If BeamLink is already in `/Applications/BeamLink.app`, skip to step 3.

With Homebrew (if `brew` is installed):

```bash
brew tap beamlink-app/beamlink
brew trust beamlink-app/beamlink   # Homebrew 6+ asks for this once for third-party taps
brew install --cask beamlink
```

Without Homebrew, download the latest DMG and verify its checksum:

```bash
INFO=$(curl -fsSL https://getbeamlink.com/version.json)
URL=$(printf '%s' "$INFO" | plutil -extract downloadUrl raw -o - -)
SUM=$(printf '%s' "$INFO" | plutil -extract checksum.value raw -o - -)
curl -fL -o /tmp/BeamLink.dmg "$URL"
echo "$SUM  /tmp/BeamLink.dmg" | shasum -a 256 -c -   # must print OK; stop if not
MOUNT=$(hdiutil attach -nobrowse -readonly /tmp/BeamLink.dmg | awk -F'\t' '/\/Volumes\//{print $NF}')
ditto "$MOUNT/BeamLink.app" /Applications/BeamLink.app
hdiutil detach "$MOUNT"
rm /tmp/BeamLink.dmg
```

The app is signed and notarized by Apple, so it opens without warnings.

## 3. Start and check

The `status` and `qr` commands need build 77 or later. Check the build first;
an older build ignores the command and opens a second copy of the app.

```bash
defaults read /Applications/BeamLink.app/Contents/Info CFBundleVersion   # must be 77 or more
```

If it is lower, update first (`brew upgrade --cask beamlink`, or install the
DMG again as in step 2), or ask the user to use the BeamLink window instead.

```bash
open -a BeamLink
sleep 3
/Applications/BeamLink.app/Contents/MacOS/BeamLinkApp status
```

`status` prints `Key: Value` lines and exits with 0 when the listener is on,
1 when BeamLink is not running or the listener is off. Example:

```text
BeamLink: 0.12.0-beta.52
App: running (pid 1830)
Listener: on (UDP 8484)
Name: Studio Mac
LAN: 192.168.0.10:8484
Phone: not connected
Paired devices: 0
Screen Recording: missing (System Settings > Privacy & Security > Screen Recording > BeamLink)
Accessibility: missing (System Settings > Privacy & Security > Accessibility > BeamLink)
Web access: off
```

If `Listener: off`, ask the user to click the BeamLink icon in the menu bar
and choose Start Listener.

## 4. Permissions (the user does this)

BeamLink needs Screen Recording (to send the screen) and Accessibility (to
apply touches and keys). If `status` shows either as missing, open the right
settings page and ask the user to turn BeamLink on:

```bash
open "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture"
open "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility"
```

BeamLink rechecks permissions every 30 seconds; run `status` again after that.

## 5. Pair a phone (the user does this)

1. The user installs the Android app (Android 8.0 or later):
   https://play.google.com/store/apps/details?id=com.getbeamlink
2. Show the pairing QR code in the terminal, or let the user use the QR in the
   BeamLink window:

   ```bash
   /Applications/BeamLink.app/Contents/MacOS/BeamLinkApp qr
   ```

3. The user scans it in the app. If the Mac asks for approval (it always does
   for the QR code in the terminal), the user checks that it is their phone and
   clicks Approve within 30 seconds.
4. `status` then shows `Paired devices: 1` and, while the phone is viewing,
   `Phone: connected`.

To use the phone away from the Mac's network, the user turns on Tailscale on
both the Mac and the phone; `status` then also shows a `Tailscale:` address.

## Troubleshooting

- The phone can't connect: both devices must reach each other on the same
  network or over Tailscale. Allow BeamLink in the Mac firewall (System
  Settings > Network > Firewall). Hand-written rules need UDP 8484 for the
  phone and TCP 8485 for browser web access; the Mac screen in a browser also
  uses a UDP port the app picks each time. Router "AP isolation" blocks
  traffic between devices.
- `status` shows an `Error:` line: report it to the user as written.
- A Mac that goes to sleep can't be reached.
- More causes in order: https://getbeamlink.com/troubleshooting

## Update

The app updates itself. With Homebrew: `brew upgrade --cask beamlink`.

## Uninstall (ask first)

Ask the user to quit BeamLink from the menu bar icon (Quit BeamLink), then:

```bash
brew uninstall --cask beamlink        # if installed with Homebrew
rm -rf /Applications/BeamLink.app     # if installed from the DMG
```

Settings, paired devices and terminal sessions stay in
`~/Library/Application Support/BeamLink`. Delete that folder only if the user
asks to remove everything.