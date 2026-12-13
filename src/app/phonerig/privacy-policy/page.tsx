import type { Metadata } from "next";

// Privacy policy for the PhoneRig Android app (Google Play listing links here).
// Keep in step with camo/docs/privacy-policy.html in the PhoneRig repo.

export const metadata: Metadata = {
  title: "PhoneRig Privacy Policy — Engineerudu",
  description: "How the PhoneRig phone-as-webcam app handles your information: it does not collect any personal data.",
};

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Camera",
    body: (
      <>
        PhoneRig asks for camera permission so it can capture video. The video is streamed directly from your phone
        to your own computer over a local connection (a USB cable using Android Debug Bridge). The video is not sent
        to the developer, is not uploaded to any server, and is not recorded or saved by the app.
      </>
    ),
  },
  {
    title: "Flashlight and wake lock",
    body: (
      <>
        The flashlight permission is used only to turn on your phone&apos;s torch when you ask it to. The wake lock
        keeps the screen and camera active while you are streaming.
      </>
    ),
  },
  {
    title: "Internet permission",
    body: (
      <>
        Android requires the internet permission for the app to open the local network connection used to stream
        video to your PC. PhoneRig does not use it to contact the developer or any third-party service.
      </>
    ),
  },
  {
    title: "Data we collect",
    body: (
      <>
        None. PhoneRig has no accounts or sign-in, no advertising, and no analytics or crash-reporting services. We do
        not collect, store, sell, or share any personal or device information.
      </>
    ),
  },
  {
    title: "PhoneRig for Windows",
    body: (
      <>
        The companion Windows app may download Google&apos;s official Android Platform-Tools from Google&apos;s
        servers (dl.google.com) so it can talk to your phone over USB. That download is subject to Google&apos;s own
        terms and privacy policy. No personal data is sent by PhoneRig as part of it. The &ldquo;PhoneRig
        Camera&rdquo; virtual webcam reads the video only from the PhoneRig app on the same computer.
      </>
    ),
  },
  {
    title: "Children",
    body: <>PhoneRig is not directed at children under 13 and does not knowingly collect information from anyone.</>,
  },
  {
    title: "Changes to this policy",
    body: (
      <>
        If this policy changes, the updated version will be posted on this page with a new &ldquo;Last
        updated&rdquo; date.
      </>
    ),
  },
  {
    title: "Contact",
    body: (
      <>
        Questions about this policy:{" "}
        <a className="text-brand underline underline-offset-2" href="mailto:nagubathula.satyasai@gmail.com">
          nagubathula.satyasai@gmail.com
        </a>
      </>
    ),
  },
];

export default function PhoneRigPrivacyPolicyPage() {
  return (
    <main className="w-full">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-5 pt-16 pb-12 md:pt-20 md:pb-14">
          <p className="text-sm font-semibold text-brand">PhoneRig</p>
          <h1 className="mt-2 text-[40px] md:text-[52px] tracking-[-0.05em] text-ink leading-[1.05]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-zinc-500">Last updated: December 13, 2026</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-5 py-12 text-zinc-700 leading-relaxed">
        <p className="text-lg">
          PhoneRig (&ldquo;the app&rdquo;) lets you use your Android phone&apos;s camera as a webcam for your own
          Windows PC. This policy explains what the app does with your information. In short:{" "}
          <strong className="text-zinc-900">PhoneRig does not collect, store, or share any personal data.</strong>
        </p>

        {sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-xl font-semibold text-zinc-900">{s.title}</h2>
            <p className="mt-2">{s.body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
