import { slugify } from "@/lib/markdown";

export interface BlogProject {
  name: string;
  repo: string;
  url: string;
  lane: string;
  stack: string[];
  summary: string;
  standout: string;
  heading: string;
  sectionId: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
  projects?: BlogProject[];
  content: string;
}

function makeProject(project: Omit<BlogProject, "sectionId">): BlogProject {
  return {
    ...project,
    sectionId: slugify(project.heading),
  };
}

const picoProjects: BlogProject[] = [
  makeProject({
    name: "USBvalve",
    repo: "cecio/USBvalve",
    url: "https://github.com/cecio/USBvalve",
    lane: "Cybersecurity / Hardware Security",
    stack: ["RP2040 / RP2350", "OLED", "USB Host", "HID"],
    summary:
      "Turns a Raspberry Pi Pico (RP2040/RP2350) with a small OLED screen into a live USB activity monitor and BadUSB detector, with support for a Pi Pico Watch version.",
    standout:
      "Shows real hardware security and USB protocol understanding instead of just blinking an LED.",
    heading: "1. USBvalve: Spot fake USB drives and BadUSB attacks",
  }),
  makeProject({
    name: "RS-Key",
    repo: "TheMaxMur/RS-Key",
    url: "https://github.com/TheMaxMur/RS-Key",
    lane: "Cybersecurity / Embedded Rust",
    stack: ["Rust no_std", "FIDO2 / WebAuthn", "PGP", "PIV / CCID"],
    summary:
      "An embedded Rust (no_std) firmware that runs FIDO2/U2F, WebAuthn passkeys, PGP, and PIV/CCID smart-card features on Pico, RP2040, or RP2350 boards.",
    standout:
      "Brings together modern login security standards and memory-safe embedded Rust, which gives you great material for security or systems interviews.",
    heading: "2. RS-Key: Build a security key in embedded Rust",
  }),
  makeProject({
    name: "pico-fido",
    repo: "polhenarejos/pico-fido",
    url: "https://github.com/polhenarejos/pico-fido",
    lane: "Cybersecurity / Hardware Auth",
    stack: ["RP2040", "FIDO2", "WebAuthn", "Passkeys"],
    summary:
      "Open-source FIDO2 and WebAuthn firmware for the Raspberry Pi Pico so you can make your own hardware security key.",
    standout:
      "You can demo it live in an interview by logging into a real account or passkey screen using a board that costs under $5.",
    heading: "3. pico-fido: Make your own $5 passkey hardware key",
  }),
  makeProject({
    name: "GP2040-CE",
    repo: "OpenStickCommunity/GP2040-CE",
    url: "https://github.com/OpenStickCommunity/GP2040-CE",
    lane: "Robotics & Hardware Control / Embedded C++",
    stack: ["Embedded C++", "RP2040", "USB HID", "Web Config"],
    summary:
      "Fast, low-latency gamepad and controller firmware for RP2040 and Raspberry Pi Pico boards with a web page built in for setup.",
    standout:
      "A solid starting point if you want to build a custom controller for a robot, rover, or drone, and it teaches fast button polling, debouncing, and USB HID.",
    heading: "4. GP2040-CE: Fast C++ controller firmware for robots and rovers",
  }),
  makeProject({
    name: "Pico-Security-System",
    repo: "Makoebu/Pico-Security-System",
    url: "https://github.com/Makoebu/Pico-Security-System",
    lane: "IoT & Smart Monitoring",
    stack: ["MFRC522 RFID", "Laser + LDR", "Flame Sensor", "I2C LCD", "Pico W"],
    summary:
      "A breadboard alarm and access system on the Raspberry Pi Pico using an MFRC522 RFID reader, laser + photoresistor (LDR) tripwire, flame sensor, I2C LCD, RGB LED, and buzzer.",
    standout:
      "Quick to wire up for a demo video, and easy to upgrade into an IoT project by adding Wi-Fi alerts on a Pico W.",
    heading: "5. Pico-Security-System: A breadboard alarm you can upgrade to IoT",
  }),
];

export const blogPosts: BlogPost[] = [
  {
    slug: "5-raspberry-pi-pico-github-projects-for-your-resume",
    title: "5 Raspberry Pi Pico & RP2040 GitHub Projects That Stand Out on a Resume",
    excerpt:
      "Skip the usual blinking-LED college projects. Here are 5 open-source Raspberry Pi Pico repos covering security keys, BadUSB detection, embedded Rust, robotics controllers, and IoT alarms.",
    publishedAt: "2026-12-01",
    readTime: "5 min read",
    category: "Hardware & Embedded",
    tags: ["Raspberry Pi Pico", "RP2040", "Cybersecurity", "Embedded Rust", "Robotics", "IoT"],
    author: {
      name: "Engineerudu Editorial",
      role: "Open Source & Systems",
    },
    projects: picoProjects,
    content: `Most student hardware resumes look the same. Almost everyone has an ultrasonic distance sensor, a basic temperature monitor, or an LED controlled over Bluetooth. Those are fine for learning, but interviewers see them every day.

A simple **Raspberry Pi Pico** (which uses the **RP2040** chip, or the newer **RP2350**) costs less than \$5, yet you can run serious firmware on it. You can build your own hardware login key, catch malicious USB devices, or write fast C++ controller code for a rover.

Here are **5 open-source GitHub projects** for the Raspberry Pi Pico that actually make someone stop and ask questions during an interview.

## Quick look at all 5 projects

| Project | Area | What you need | Why interviewers like it |
| :--- | :--- | :--- | :--- |
| **USBvalve** | Cybersecurity / Hardware Security | Pico (RP2040/RP2350), small OLED screen | Catches BadUSB / fake keyboard attacks live |
| **RS-Key** | Cybersecurity / Embedded Rust | Pico (RP2040/RP2350), \`no_std\` Rust | Memory-safe Rust + real security standards |
| **pico-fido** | Cybersecurity / Hardware Auth | Raspberry Pi Pico, FIDO2 / WebAuthn | Live passkey login demo on a \$5 board |
| **GP2040-CE** | Robotics & Control / Embedded C++ | Pico / RP2040, Embedded C++ | Fast button reading, debouncing, rover/UAV control |
| **Pico-Security-System** | IoT & Smart Monitoring | MFRC522 RFID, laser + LDR, flame sensor, LCD | Fast breadboard demo + easy Pico W Wi-Fi upgrade |

## 1. USBvalve: Spot fake USB drives and BadUSB attacks

**GitHub:** [cecio/USBvalve](https://github.com/cecio/USBvalve) · **Area:** Cybersecurity / Hardware Security

A classic hardware attack is the "BadUSB" trick: someone plugs in what looks like a normal pen drive, but it tells your computer it is a keyboard and types harmful commands in less than a second. **USBvalve** puts a Raspberry Pi Pico (RP2040 or RP2350) with a small OLED screen between a USB device and your computer. It watches USB traffic live and warns you if a device acts like a hidden keyboard or BadUSB injector. It even supports a tiny **Pi Pico Watch** build.

### What it does and what you learn
- Reads USB device details before trusting what is plugged in.
- Watches USB Host HID activity to spot unusual keystroke bursts.
- Shows live status on a small OLED display.

### Why it stands out on a resume
This shows practical hardware security and real understanding of how USB works, instead of just blinking lights or reading basic sensors.

> **Tip:** For a demo, record a short video showing a normal mouse or flash drive vs. a simulated BadUSB script, and show the OLED screen catching the suspicious keystrokes.

## 2. RS-Key: Build a security key in embedded Rust

**GitHub:** [TheMaxMur/RS-Key](https://github.com/TheMaxMur/RS-Key) (found on [github.com/topics/raspberry-pi-pico](https://github.com/topics/raspberry-pi-pico)) · **Area:** Cybersecurity / Embedded Rust

**RS-Key** is firmware written in embedded Rust (\`no_std\`, meaning it runs straight on the chip with no operating system). It turns a Pico, RP2040, or RP2350 board into a full security token supporting **FIDO2/U2F**, **WebAuthn passkeys**, **PGP**, and **PIV/CCID smart-card** features.

### What it does and what you learn
- Writing \`no_std\` Rust for small microcontrollers where memory is tight.
- How modern login keys, passkeys, and smart-card standards work under the hood.
- Handling cryptographic keys and USB communication safely without crashes or memory bugs.

### Why it stands out on a resume
Combining real login security standards with memory-safe embedded Rust gives you a huge talking point for both security and systems engineering interviews.

> **Note:** Even if you only start by building the firmware and reading one module at a time, being able to explain why Rust helps avoid memory bugs in USB code goes a long way in interviews.

## 3. pico-fido: Make your own $5 passkey hardware key

**GitHub:** [polhenarejos/pico-fido](https://github.com/polhenarejos/pico-fido) (found on [github.com/topics/raspberry-pi-pico](https://github.com/topics/raspberry-pi-pico)) · **Area:** Cybersecurity / Hardware Auth

If you want a security key project you can get running fast, **pico-fido** is open-source **FIDO2/WebAuthn** firmware for the Raspberry Pi Pico. Flash it onto a Pico, plug it into your laptop, and websites treat it like a real hardware security key.

### What it does and what you learn
- How passkeys and hardware 2FA work when a website asks your key to prove who you are.
- How the browser talks to a USB security device and asks you to tap the button to confirm.

### Why it stands out on a resume
It is one of the easiest projects to **demo live in an interview**. You can pull a \$5 board out of your bag, plug it in, press the button, and sign into a real account or passkey test page right in front of the interviewer.

> **Tip:** Test it on a demo WebAuthn site (or build a tiny login page yourself) so you can show both the browser prompt and the Pico signing the request.

## 4. GP2040-CE: Fast C++ controller firmware for robots and rovers

**GitHub:** [OpenStickCommunity/GP2040-CE](https://github.com/OpenStickCommunity/GP2040-CE) · **Area:** Robotics & Control / Embedded C++

**GP2040-CE** is open-source controller and gamepad firmware for the RP2040 and Raspberry Pi Pico, written in Embedded C++. It is built for very low delay and even serves a **web-based settings page** straight from the board so you can remap buttons and pins from your browser.

### What it does and what you learn
- Fast, reliable button reading (polling) and clean switch debouncing so presses never double-fire.
- How USB HID controllers send input packets quickly without lag.
- How a small board can host a clean web config tool for users.

### Why it stands out on a resume
If you want to build a custom handheld controller for a **robot, rover, or drone (UAV)**, this is a great codebase to build on. It shows you care about low latency and real-time Embedded C++.

> **Tip:** Fork it and wire up joysticks or toggle switches to control a small rover or robot arm, then measure how fast inputs reach your receiver.

## 5. Pico-Security-System: A breadboard alarm you can upgrade to IoT

**GitHub:** [Makoebu/Pico-Security-System](https://github.com/Makoebu/Pico-Security-System) · **Area:** IoT & Smart Monitoring

**Pico-Security-System** combines several everyday sensors into one clean access and safety monitor on the Raspberry Pi Pico. It uses an **MFRC522 RFID card reader**, a **laser + photoresistor (LDR) tripwire**, a **flame sensor**, an **I2C LCD screen**, an **RGB LED**, and a **buzzer**.

### What it does and what you learn
- Connecting multiple sensors and displays at once using SPI (for RFID), I2C (for the LCD), and analog/digital pins.
- Managing simple states like Armed, Disarmed, Card Accepted, and Alarm Triggered.

### Why it stands out on a resume
You can wire it up quickly on a breadboard for a crisp demo video or college expo. Better yet, it is easy to turn into a full IoT project by moving it to a **Raspberry Pi Pico W** and sending Wi-Fi alerts or logs to your phone or a database.

> **Note:** Try adding Pico W Wi-Fi alerts (like a Telegram message, webhook, or database log) whenever the laser tripwire or flame sensor goes off. That single upgrade turns a breadboard circuit into a real IoT node.

## Which one should you pick?

Do not try to build all five at once. Pick the one that matches the jobs you want:

- **Want Cybersecurity or AppSec roles?** Start with **USBvalve** or **pico-fido**.
- **Want Embedded Rust or Systems roles?** Study and build **RS-Key**.
- **Want Robotics or Embedded C++ roles?** Build a custom controller using **GP2040-CE**.
- **Want IoT or a fast breadboard demo?** Start with **Pico-Security-System** and add Wi-Fi alerts on a Pico W.

## How to put it on your resume

Just flashing someone else's code is a good start, but do not stop there. Make it your own in three simple steps:

1. **Change or add one feature:** Add a custom alert screen on USBvalve, wire pico-fido with your own login page, adapt GP2040-CE for a rover, or add Pico W Wi-Fi alerts to Pico-Security-System.
2. **Test and note real numbers:** Measure response time, memory used, or how fast it reacts, and write those numbers down.
3. **Add a clean README and short demo video:** Put a clear wiring diagram, pin list, and a 20-second clip at the top of your GitHub repo.

Here is a simple example of how you can write it on your resume:

\`\`\`text
Hardware Security Project — Raspberry Pi Pico (RP2040)
- Built a USB activity monitor using open-source USBvalve firmware and an OLED display to spot simulated BadUSB keystroke attacks.
- Tested USB device detection live and documented the wiring, setup steps, and demo video on GitHub.
\`\`\`

Pick one project, grab a Pico, and build something you can actually plug in and show off in your next interview.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatBlogDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
