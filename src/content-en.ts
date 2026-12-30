/**
 * Homepage content (English). Same shape as the Korean content in content.ts.
 * Every image is a real capture of the app; no drawn mockups.
 */
import {
  PLAY_URL,
  SKILL_URL,
  SOURCE_PUBLIC,
  type Shot,
  type SiteContent,
  collectText,
  ko,
} from "./content";

export const designDirectionEn =
  "A free remote desktop for seeing and controlling your Mac from an Android phone. Devices connect directly, with no account and no cloud.";

/** 화면 파일은 두 언어가 같이 쓴다. 설명 글만 따로 둔다. */
function figureShot(id: string): Shot {
  const figure = ko.workspace.figures.find((f) => f.id === id);
  if (!figure) throw new Error(`unknown figure: ${id}`);
  return figure.shot;
}

const shellLines = (id: string): string[] =>
  ko.install.tabs.find((t) => t.id === id)?.lines ?? [];

export const en: SiteContent = {
  nav: [
    { label: "Screen control", href: "/#features" },
    { label: "Workspace", href: "/#workspace" },
    { label: "Security", href: "/#security" },
    { label: "FAQ", href: "/#faq" },
    { label: "Changelog", href: "/changelog" },
    { label: "Troubleshooting", href: "/troubleshooting" },
  ],
  hero: {
    title: "See and control your Mac's screen from your phone",
    lead: "Scan a QR code once and your Android phone connects straight to your Mac. No account, no server in between.",
    primaryCta: { label: "Download for Mac", href: "/download" },
    secondaryCta: {
      label: "Get it on Google Play",
      href: PLAY_URL,
      badge: "/assets/google-play-en.png",
    },
    trust: SOURCE_PUBLIC ? "Free · Apache-2.0 open source" : "Free",
    requirements: "Apple Silicon Mac, macOS 14 or later · Android 8.0 or later",
    mac: {
      ...ko.hero.mac,
      alt: "A Mac desktop with the BeamLink workspace open, showing a website repository's code and terminal.",
    },
    phone: {
      ...ko.hero.phone,
      alt: "BeamLink on an Android phone, showing the same Mac's editor and terminal in Fit to phone.",
    },
    caption: "A Mac and the Android phone connected to it, captured in the app",
  },
  features: {
    title: "Screen control",
    lead: "Touch and keyboard input go straight to the Mac. When the network slows down, the current frame still comes first.",
    phone: {
      ...ko.features.phone,
      alt: "The Mac's screen on the phone while a terminal command is typed on the phone keyboard.",
    },
    points: [
      {
        title: "Touch and drag",
        description:
          "Tap to click, long press to right-click. Drag, two-finger scroll and pinch zoom all work.",
      },
      {
        title: "Keyboard and clipboard",
        description:
          "Type in any language and send Esc, Tab and F1–F12. Copy on one device, paste on the other.",
      },
      {
        title: "Fit to phone",
        description:
          "The Mac makes a virtual screen in your phone's shape, with no black bars. Windows go back where they were when you finish.",
      },
      {
        title: "Hide My Screen",
        description:
          "Keep your work off the monitor in front of the Mac while you control it remotely.",
      },
      {
        title: "Up to 1440p, 120 fps",
        description:
          "Choose fast response or quality, or set resolution, frame rate and bitrate yourself. 120 fps needs a phone that supports it.",
      },
      {
        title: "Sound and monitors",
        description:
          "Hear the Mac in 48 kHz stereo and pick which connected monitor to view.",
      },
      {
        title: "Files",
        description:
          "Browse the Mac's folders, upload and download. Uploads go up to 64 MB per file.",
      },
      {
        title: "Wake and lock",
        description:
          "Wake a sleeping Mac on the same network, and lock it when you disconnect.",
      },
    ],
  },
  browser: {
    title: "In a browser, without the app",
    lead: "Turn on web access on the Mac to control its screen and use its terminals from Chrome. The first time, compare the 6-digit code in the browser and approve it on the Mac.",
    shot: {
      ...ko.browser.shot,
      alt: "The Mac's screen in Chrome, with an editor and a terminal open on it.",
    },
  },
  workspace: {
    title: "Workspace",
    lead: "The Mac app includes a terminal workspace for your projects. Use terminals, an editor, Git and coding agents in one window, then continue on the phone.",
    main: {
      ...ko.workspace.main,
      alt: "The BeamLink workspace with a file list, a code editor and a terminal running tests side by side.",
    },
    figures: [
      {
        id: "git",
        title: "Git changes and diffs",
        description:
          "Review changed files, stage, commit and review pull requests in the same window.",
        shot: {
          ...figureShot("git"),
          alt: "The workspace showing a list of changed files and a code diff.",
        },
      },
      {
        id: "phone",
        title: "The same session on the phone",
        description:
          "Sessions run on the Mac. Pick them up on the phone; they keep running if the connection drops.",
        shot: {
          ...figureShot("phone"),
          alt: "Continuing a Mac terminal session in the BeamLink app on the phone.",
        },
      },
    ],
    points: [
      {
        title: "Agent notifications",
        description:
          "Your phone tells you when an agent like Claude Code or Codex finishes or needs an answer.",
      },
      {
        title: "Sessions that stay up",
        description:
          "Running programs survive closing the app and updating the terminal engine.",
      },
      {
        title: "Other Macs and SSH",
        description:
          "Add another Mac's projects and open saved servers in a new tab.",
      },
      {
        title: "Issues and pull requests",
        description:
          "Open GitHub and Linear issues, hand them to an agent and merge the pull request.",
      },
      {
        title: "Voice input",
        description:
          "Speech is turned into text on the Mac. The audio never leaves it.",
      },
      {
        title: "Quick terminal",
        description: "Open a terminal over any app with a shortcut.",
      },
    ],
  },
  security: {
    title: "Security",
    lead: "Your screen and input travel only over an encrypted connection between the Mac and the phone. They never pass through a server run by BeamLink.",
    points: [
      {
        title: "Paired devices only",
        description:
          "The phone connects only to the Mac whose certificate fingerprint is in the QR code. A new phone can't connect without the QR code on the Mac's screen or approval on the Mac.",
      },
      {
        title: "Private networks only",
        description:
          "Connections are accepted from private networks, such as your Wi-Fi, and Tailscale. Public addresses are refused.",
      },
      {
        title: "Encrypted notifications",
        description:
          "Only agent notifications use a push service. They are encrypted with a key your phone registered and can't be read on the way.",
      },
    ],
    note: "Away from home, turn on Tailscale on both devices to connect. The connection ends when the Mac goes to sleep.",
  },
  install: {
    title: "Install",
    lead: "The Mac app is notarized by Apple, and new versions install from inside the app.",
    steps: [
      {
        title: "Install on both devices",
        description: "Put BeamLink on your Mac and your Android phone.",
      },
      {
        title: "Scan the QR code",
        description:
          "Scan the QR code on the Mac with your phone. If the Mac asks for approval, allow it.",
      },
      {
        title: "See and control",
        description: "After the first time, your phone reconnects on its own.",
      },
    ],
    tabs: [
      { id: "brew", label: "Homebrew", lines: shellLines("brew") },
      {
        id: "agent",
        label: "AI agent",
        plain: true,
        lines: [`Read ${SKILL_URL} and install BeamLink on this Mac.`],
      },
      { id: "upgrade", label: "Update", lines: shellLines("upgrade") },
    ],
    copyLabel: "Copy",
    copiedLabel: "Copied",
    note: "If you installed from the DMG, the app downloads new versions itself.",
    link: { label: "DMG download and setup guide", href: "/download" },
  },
  openSource: {
    title: "Open source",
    lead: "The source of the Mac app, the Android app and this website is public under the Apache-2.0 license.",
    repoName: ko.openSource.repoName,
    license: ko.openSource.license,
    viewLabel: "View on GitHub",
    updatesTitle: "Recent updates",
    updates: [
      {
        date: "12.30",
        version: "Mac 0.12.0-beta.75",
        text: "Full-screen programs keep their scrolling and screen after an update",
      },
      {
        date: "12.30",
        version: "Android 0.12.0-beta.37",
        text: "Fixes for large images in the terminal and an empty project list after reopening",
      },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "Can I actually control my Mac from the phone?",
        answer:
          "Yes. A tap becomes a click, and drag, scroll and pinch zoom work too. You can type in any language and use special keys such as Esc, Tab and F1–F12. Tap a special key to press it once, or long press to hold it down.",
      },
      {
        question: "Is it really free?",
        answer: `Yes. The Mac and Android apps are both free, with no payments, ads or sign-up.${SOURCE_PUBLIC ? " The source code is public under the Apache-2.0 license." : ""}`,
      },
      {
        question: "Which devices can I use?",
        answer:
          "An Apple Silicon Mac (M1 or later, macOS 14 or later) and a device with Android 8.0 or later. There is no iPhone or iPad app yet, and Intel Macs, Windows and Linux can't share their screens yet.",
      },
      {
        question: "Does it work away from home or on a work network?",
        answer:
          "Turn on Tailscale on the Mac and the phone to connect across networks. The same applies to work, school and public networks that block traffic between devices, and to CGNAT. On the same network, the screen works without outside internet.",
      },
      {
        question: "What if the screen is slow or choppy?",
        answer:
          "Switch the phone app's performance mode to Fast and use 5 GHz Wi-Fi close to the router. When the network wobbles, quality drops for a moment and then recovers.",
      },
      {
        question: "Can I connect when the Mac is off or asleep?",
        answer:
          "If only the display is off, you can wake it from the phone. When the Mac goes to sleep the connection ends, and Wake the Mac works only on the same network. It needs Wake for network access turned on, and Ethernet is most reliable. A Mac that is shut down can't be reached.",
      },
      {
        question: "Can I use the terminal and coding agents?",
        answer:
          "Yes. Open a terminal for each project in the Mac app's workspace and continue on the phone. Sessions run on the Mac, so they keep going when the connection drops.",
      },
      {
        question: "What do I check the first time I connect?",
        answer:
          "Scan the QR code on the Mac's screen with your phone. If the Mac asks for approval, check that it is your phone and allow it. When you connect from a browser, check that the 6-digit code is the same on both sides, then approve.",
      },
      {
        question: "Does my screen data leave my devices?",
        answer:
          "No. Screen and input travel only over an encrypted connection between your two devices. Agent notifications go through a push service to wake the phone, but their content is encrypted with a key your phone registered.",
      },
      {
        question: "Why does the Mac app ask for permissions?",
        answer:
          "'Screen Recording' is needed to send the screen to your phone, and 'Accessibility' to pass your touches and keystrokes to the Mac. No data is collected through them.",
      },
      {
        question: "What do I need to open in my firewall?",
        answer:
          "Allow BeamLink in the Mac firewall. If you write rules by hand, the phone connection uses UDP 8484 and browser web access uses TCP 8485. Viewing the screen in a browser also needs a UDP port the app picks each time. Both fixed ports can be changed in the Mac app's settings.",
      },
      {
        question: "What should I do if it won't connect?",
        answer:
          "Check that both devices are on the same network, that the Mac firewall allows BeamLink and that the router's 'AP isolation' is off. If that doesn't help, write to help@getbeamlink.com with the details from the app's Diag screen.",
        link: { label: "Troubleshooting guide", href: "/troubleshooting" },
      },
    ],
  },
  footer: {
    brand: "BeamLink",
    links: [
      { label: "Download", href: "/download" },
      { label: "Changelog", href: "/changelog" },
      { label: "Troubleshooting", href: "/troubleshooting" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Contact", href: "mailto:help@getbeamlink.com" },
    ],
    copyright: ko.footer.copyright,
  },
};

export const siteContentTextEn = [designDirectionEn, ...collectText(en)].join(
  " ",
);
