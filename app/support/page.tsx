import Link from "next/link";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  path: "/support",
  title: "Support — Strike GOAT",
  description:
    "Get help with Strike GOAT. FAQ, troubleshooting, and contact information. We respond within 48 hours.",
});

function Nav() {
  return (
    <nav className="border-b border-[#1F1F1F] bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4ADE80]">
            <span className="text-[14px] font-black text-black">SG</span>
          </div>
          <span className="text-base font-bold text-white">Strike GOAT</span>
        </Link>
        <Link href="/" className="text-sm text-gray-400 transition hover:text-white">
          &larr; Back to Home
        </Link>
      </div>
    </nav>
  );
}

const faqs = [
  {
    q: "Why do I need an iPhone Pro?",
    a: "Strike GOAT uses the LiDAR (Light Detection and Ranging) scanner found exclusively on iPhone Pro models. The LiDAR sensor creates a precise 3D depth map of your environment 60 times per second, allowing the app to track your body position in three dimensions — not just a flat 2D silhouette. This depth data is essential for accurately measuring joint angles, balance shifts, and technique quality. Regular iPhones without LiDAR cannot provide this level of analysis. Compatible models: iPhone 12 Pro, 12 Pro Max, 13 Pro, 13 Pro Max, 14 Pro, 14 Pro Max, 15 Pro, 15 Pro Max, 16 Pro, 16 Pro Max and later Pro models.",
  },
  {
    q: "How do I record a technique?",
    a: "1. Open Strike GOAT and tap the Camera tab at the bottom of the screen. 2. Select the technique you want to practice from the technique selector (Ball Strike, Ball Control, Dribble, Header, or Shot). 3. Position your iPhone Pro so your full body is visible in the camera frame — prop it against something or use a tripod for best results. 4. Tap the record button and perform your technique. 5. The app analyzes each rep in real time and displays your score. 6. Tap stop when you're done to see your full session summary and AI coaching tips.",
  },
  {
    q: "Why isn't the skeleton overlay showing?",
    a: "The body tracking skeleton requires your full body to be visible in the camera frame. Common fixes: (1) Move back so your entire body from head to feet is in frame — at least 1.5–2 meters from the camera is usually ideal. (2) Ensure you have adequate lighting — avoid strong backlighting like a bright window behind you. (3) Wear form-fitting clothing so the Vision framework can distinguish body segments accurately. (4) Make sure you're in a reasonably uncluttered area. If the issue persists, try restarting the camera session by tapping Back and starting again.",
  },
  {
    q: "Can I use Strike GOAT indoors?",
    a: "Yes! Strike GOAT works indoors and outdoors. For best results indoors: use a room with good, even lighting (avoid very dark rooms or single bright spotlight conditions), ensure you have enough space to perform the technique properly, and make sure the LiDAR sensor has clear line-of-sight to your body (no glass or reflective surfaces directly between you and the camera). Outdoors in natural daylight typically gives the best tracking quality.",
  },
  {
    q: "How do I delete my data?",
    a: "You have two options: (1) Partial delete — open Strike GOAT, go to Settings (gear icon), and tap 'Clear All Data.' This removes all session history and resets the app. (2) Complete delete — delete the Strike GOAT app from your iPhone. This permanently removes the app and all associated data, including SwiftData sessions and UserDefaults preferences. Since all data is stored locally on your device, there is no server-side data to request deletion of.",
  },
  {
    q: "Which techniques are supported?",
    a: "Strike GOAT currently supports 5 soccer techniques: (1) Ball Strike — kicking the ball with power and accuracy; (2) Ball Control — first touch and ball reception; (3) Dribble — running with the ball under control; (4) Header — heading the ball; (5) Shot — shooting on goal. Each technique has its own dedicated scoring algorithm trained on the specific biomechanics of that movement. More techniques may be added in future updates.",
  },
  {
    q: "What does the score mean?",
    a: "Your score is a 0–100 rating of your technique quality for that rep. It is calculated from 5 sub-scores: Approach Angle, Contact Quality, Follow-Through, Balance, and Timing. The skill levels are: Beginner (0–20), Amateur (21–40), Pro (41–70), Elite (71–90), and GOAT (91–100). The score reflects execution quality relative to ideal biomechanics for that technique — not a comparison to other users.",
  },
  {
    q: "Does the app require an internet connection?",
    a: "No. Strike GOAT works completely offline. All analysis is performed on-device using Apple's ARKit and Vision framework. No internet connection is needed to record sessions, analyze technique, view progress, or read the technique library. The only time internet is used is to download the app from the App Store initially.",
  },
  {
    q: "Is my camera footage saved or sent anywhere?",
    a: "No. Camera frames are processed in real time by your device's processor and are never saved to storage or transmitted anywhere. What gets stored locally is only the derived data: skeletal joint scores, overall scores, and AI coaching text. No video or images of you are retained. Your training is completely private.",
  },
  {
    q: "The app says my iOS version is not supported. What should I do?",
    a: "Strike GOAT requires iOS 18.0 or later. Go to Settings → General → Software Update on your iPhone to update to the latest iOS version. If your device supports iOS 18 but the App Store still shows it as incompatible, ensure you have a qualifying iPhone Pro model with LiDAR.",
  },
  {
    q: "The app is running slowly or freezing. How do I fix it?",
    a: "LiDAR and Vision processing is intensive. Try: (1) Close other apps running in the background. (2) Make sure your iPhone is not in Low Power Mode (Settings → Battery). (3) Ensure your device is not overheating — let it cool down before a session. (4) Restart the app or your device. If problems persist, contact us with your iPhone model and iOS version.",
  },
  {
    q: "Is Strike GOAT available in my language?",
    a: "Strike GOAT is available in English, Spanish (Español), French (Français), Portuguese (Português), and Chinese (中文). The app automatically uses your device's language setting. To change language, go to iOS Settings → Strike GOAT → Language.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Nav />

      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">Help Center</p>
          <h1 className="mt-3 text-4xl font-black text-white">Support</h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-400">
            Find answers to common questions below, or reach out directly — we respond within 48 hours.
          </p>
        </div>

        {/* App info cards */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            { label: "App Version", value: "1.0" },
            { label: "iOS Requirement", value: "iOS 18.0+" },
            { label: "Device Required", value: "iPhone Pro" },
          ].map((item) => (
            <div key={item.label} className="card rounded-xl p-4 text-center">
              <p className="text-xs text-gray-400">{item.label}</p>
              <p className="mt-1 text-base font-bold text-white">{item.value}</p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="mb-6 text-2xl font-black text-white">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group card rounded-xl border border-[#1F1F1F] bg-[#111111]"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-4 p-5 text-sm font-semibold text-white marker:hidden list-none">
                  <span>{faq.q}</span>
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="border-t border-[#1F1F1F] px-5 pb-5 pt-4">
                  <p className="text-sm leading-7 text-gray-400">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Contact section */}
        <div
          className="rounded-3xl border border-[#4ADE80]/20 bg-[#4ADE80]/5 p-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4ADE80]/20">
            <svg
              className="h-7 w-7 text-[#4ADE80]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
          </div>
          <h2 className="text-xl font-black text-white">Still need help?</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm text-gray-400">
            Can&apos;t find what you&apos;re looking for? Send us an email and we&apos;ll get back to you
            within 48 hours.
          </p>
          <a
            href="mailto:vamosmexico2018.ahm@gmail.com"
            className="mt-6 inline-flex max-w-full items-center gap-2 rounded-xl [overflow-wrap:anywhere] bg-[#4ADE80] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#22C55E] motion-safe:active:scale-95"
          >
            <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            vamosmexico2018.ahm@gmail.com
          </a>
          <p className="mt-3 text-xs text-gray-400">Response time: within 48 hours</p>

          <div className="mt-6 flex flex-col gap-1 text-xs text-gray-400">
            <p>When contacting support, please include:</p>
            <p>Your iPhone model &middot; iOS version &middot; App version (1.0) &middot; Description of the issue</p>
          </div>
        </div>

        {/* Footer links */}
        <div className="mt-16 flex flex-wrap gap-4 border-t border-[#1F1F1F] pt-8">
          <Link href="/" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Home
          </Link>
          <Link href="/privacy" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Privacy Policy
          </Link>
          <Link href="/data-protection" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Data Protection
          </Link>
        </div>
      </main>
    </div>
  );
}
