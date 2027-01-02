<p align="center"><img src="SonarSnap.png" width="128" alt="SonarSnap"></p>
<h1 align="center">SonarSnap</h1>
<p align="center">Take screenshots on Windows, mark them up, pin them to the screen and copy text out of them.</p>
<p align="center"><a href="https://sonarsnap.com"><b>sonarsnap.com</b></a></p>

<p align="center"><img src="capture-en.png" width="820" alt="A capture in SonarSnap, with sample data"></p>

## Download

Go to the [**latest release**](https://github.com/manhhnit/sonarsnap/releases/latest) and pick one file:

| File | For |
|---|---|
| `SonarSnap-…-setup.exe` | Most people. Installs for your account only, needs no admin rights and can update itself. |
| `SonarSnap-…-portable.zip` | Running without installing. Unzip it and start `SonarSnap.exe`; settings are kept in the `Data` folder next to it. |

Needs 64-bit Windows 10 (1809) or later. Nothing else has to be installed.

The "Source code" files on the release page are added by GitHub and do not contain the app.

### "Windows protected your PC"

The app is not code-signed, so Windows may show this the first time. Make sure the file came from this page, then choose **More info → Run anyway**.
To check a download, compare the SHA-256 shown next to it with the result of `Get-FileHash <file>` in PowerShell.

### The shortcut opens another app

When another app already uses your shortcut, SonarSnap says so and uses `Ctrl+Alt+A` for now. Choose the one you like under **Settings → Capture**, or exit the other app.

If `PrtSc` opens Snipping Tool: Windows 11 keeps this key for itself by default. Press `Ctrl+Alt+A` in the meantime, and do one of these:

- In Windows, open **Settings → Accessibility → Keyboard** and turn off **Use the Print screen key to open screen capture**. Then exit SonarSnap from its tray icon and start it again. If nothing changes, sign out of Windows and back in.
- Or choose another shortcut in SonarSnap under **Settings → Capture**.

## Features

- **Capture** an area, a window, a long scrolling page or a wide table. The shortcut is `PrtSc`; you can change it.
- **Mark up** with arrows, boxes, text, step numbers and emoji, and pixelate private details. SonarSnap can find emails, phone numbers and card numbers for you; check the image before you share it, as it can miss some.
- **Straighten** a crooked image with a ruler or automatically, and crop, turn or flip it.
- **Record a step-by-step guide**: do a task once, and each click becomes a step with a picture and a text. Draw on the pictures, hide private details in all steps at once, save it to go on later, and export it to Word or PDF with your logo.
- **Record your screen as a video**, an area, a window or the whole screen, with or without a guide: cut out the part you need, crop it, draw on it or pixelate parts of it, and save it as MP4 or GIF. Record the computer's sound, your microphone, or both.
- **Magnifier**: hold `Space` to zoom in and see colour codes.
- **Pin** images above other windows, draw right on them, and minimize them when they are in the way. They can come back the next time the app starts, and a power cut does not lose them.
- **Copy text** out of images. Recognition runs on your computer and reads English, Vietnamese and Simplified Chinese.
- **Image history**, if you turn it on: get back captures of the last days.
- Available in English, Vietnamese and Chinese.

The [step-by-step guide](https://sonarsnap.com/guide/) shows how to do each of these. In the app, open **Help** from the tray icon for all features and shortcuts.

## Privacy

Your images stay on your computer. The image history is off until you turn it on; it is kept unencrypted in your Windows profile, deletes old images by itself and is removed when you uninstall. The app contacts GitHub once a day to look for a new version; you can turn this off in **Settings → About**. If you allow it, the app sends a short report when it runs into a problem or is slow, without images, file names or content of yours; you can change this in **Settings → General**. While you record a guide, the app takes a picture of the window at each click; it does not record what you type. Pinned images lie unencrypted in your Windows profile while they are pinned, and are deleted from there when you close them or choose not to keep them as you exit. A guide is only in memory until you save or export it. A guide you save keeps the original pictures and video, unencrypted, so anyone who opens that file can see what you hid; share an exported file instead. A video of the screen is recorded only if you turn it on; until you save it, it lies unencrypted in your Windows profile, and it is deleted when you close its window. Emails, phone numbers and card numbers to hide are looked for on your computer. The Translate button opens Google Translate in your browser with the text you selected.

## Problems and ideas

Write in [Issues](https://github.com/manhhnit/sonarsnap/issues). Please mention your app and Windows versions, and hide private details in any screenshots. No GitHub account? Write to support@sonarsnap.com.
