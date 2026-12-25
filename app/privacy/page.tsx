import Link from "next/link";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy — Strike GOAT",
  description:
    "Strike GOAT privacy policy. We do not collect personal data. All analysis is on-device. No servers, no accounts, no tracking.",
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

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Nav />

      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">Legal</p>
          <h1 className="mt-3 text-4xl font-black text-white">Privacy Policy</h1>
          <p className="mt-4 text-base text-gray-400">
            Effective Date: April 15, 2026 &nbsp;&middot;&nbsp; Developer: Alex Mitre
          </p>
          <div
            className="mt-6 rounded-2xl border border-[#4ADE80]/20 bg-[#4ADE80]/5 p-4"
          >
            <p className="text-sm font-semibold text-[#4ADE80]">Short version</p>
            <p className="mt-1 text-sm text-gray-400">
              Strike GOAT does not collect, store, or transmit any personal data. All processing
              happens on your device. No account required. No internet needed.
            </p>
          </div>
        </div>

        <div className="space-y-12 text-sm leading-7 text-gray-400">

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">1. Overview</h2>
            <p>
              This Privacy Policy describes how the mobile application &quot;Strike Like the GOAT!&quot;
              (also referred to as &quot;Strike GOAT,&quot; &quot;the App,&quot; &quot;we,&quot; or &quot;us&quot;) handles your
              information. We are committed to protecting your privacy. This policy applies to
              all versions of Strike GOAT on the Apple App Store.
            </p>
            <p className="mt-4">
              <strong className="text-white">Developer:</strong> Alex Mitre
              <br />
              <strong className="text-white">Contact:</strong>{" "}
              <a href="mailto:vamosmexico2018.ahm@gmail.com" className="text-[#4ADE80] underline underline-offset-2">
                vamosmexico2018.ahm@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">2. Information We Do NOT Collect</h2>
            <p>We do not collect, store, or transmit:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Personal identifiers (name, email address, phone number, date of birth)</li>
              <li>Location data (GPS coordinates, IP address, region)</li>
              <li>Video recordings or images from your camera</li>
              <li>Biometric data (face recognition, body measurements)</li>
              <li>Usage analytics or behavioral data</li>
              <li>Crash reports sent to us (crashes go to Apple&apos;s system, not us)</li>
              <li>Device identifiers (IDFA, IDFV, serial number)</li>
              <li>Payment information</li>
              <li>Contacts, calendar, or other device data</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">3. Camera and LiDAR Usage</h2>
            <p>
              Strike GOAT requires access to your device camera and LiDAR sensor to perform
              soccer technique analysis. Here is exactly how this works:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Real-time processing only:</strong> Camera frames
                are processed in real-time by Apple&apos;s ARKit and Vision framework entirely within
                your device&apos;s processor (CPU/GPU/Neural Engine).
              </li>
              <li>
                <strong className="text-white">No recording to storage:</strong> No video or images
                from your camera are saved to your device or any server as part of the analysis.
              </li>
              <li>
                <strong className="text-white">No transmission:</strong> Camera data never leaves
                your device. There are no network calls made during analysis.
              </li>
              <li>
                <strong className="text-white">Skeleton data only:</strong> What gets stored
                locally are skeletal joint coordinates and derived scores — not images.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">4. Data Stored on Your Device</h2>
            <p>
              The following data is stored locally on your device only, using Apple&apos;s
              SwiftData framework. It never leaves your device:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Session records:</strong> Date, technique type,
                duration, overall score, and 5 sub-scores (Approach Angle, Contact Quality,
                Follow-Through, Balance, Timing).
              </li>
              <li>
                <strong className="text-white">AI coaching tips:</strong> Text feedback generated
                locally for each session.
              </li>
              <li>
                <strong className="text-white">User preferences:</strong> Name, preferred position,
                app language — stored in UserDefaults on your device.
              </li>
              <li>
                <strong className="text-white">App settings:</strong> Haptics on/off, measurement
                units, theme preferences.
              </li>
            </ul>
            <p className="mt-4">
              All of this data is stored exclusively on your device. It is subject to your
              device&apos;s own security protections, including encryption at rest (if you have
              device encryption enabled) and access controls (Face ID / Touch ID / passcode).
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">5. On-Device Processing</h2>
            <p>
              All soccer technique analysis in Strike GOAT is performed entirely on your device
              using Apple frameworks:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">ARKit:</strong> Provides 3D spatial tracking
                using the LiDAR sensor.
              </li>
              <li>
                <strong className="text-white">Vision framework:</strong> Performs body pose
                detection and skeletal joint tracking.
              </li>
              <li>
                <strong className="text-white">Core ML (if applicable):</strong> Any machine
                learning inference runs locally on the device&apos;s Neural Engine.
              </li>
            </ul>
            <p className="mt-4">
              Strike GOAT does not use any third-party AI APIs, cloud processing services,
              or remote model inference.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">6. No Account Required</h2>
            <p>
              Strike GOAT requires no account, registration, sign-in, or authentication of
              any kind. You do not need to provide any personal information to use the app.
              The app works immediately after installation with zero setup required.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">7. No Third-Party SDKs or Analytics</h2>
            <p>
              Strike GOAT contains no third-party tracking, analytics, advertising, or
              monetization SDKs. Specifically, we do not use:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Analytics platforms (Google Analytics, Firebase, Mixpanel, Amplitude)</li>
              <li>Crash reporting SDKs (Crashlytics, Sentry, Bugsnag)</li>
              <li>Advertising networks (Google Ads, Facebook Audience Network)</li>
              <li>Attribution SDKs (Appsflyer, Adjust, Branch)</li>
              <li>Social login SDKs (Sign in with Google, Facebook Login)</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">8. Internet Access</h2>
            <p>
              Strike GOAT does not require internet access to function. All features —
              including technique analysis, scoring, coaching tips, and progress tracking —
              work completely offline. The app does not make any network requests during
              normal operation.
            </p>
            <p className="mt-4">
              The only network activity associated with Strike GOAT is standard App Store
              operations handled by Apple (download, updates, app store reviews).
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">9. Apple App Store</h2>
            <p>
              When you download or update Strike GOAT through the Apple App Store, Apple may
              collect standard metrics per their own privacy policy. This data is collected
              by Apple, not by us. We receive only aggregate, anonymized statistics from App
              Store Connect (total downloads, crash frequency) with no personally identifiable
              information.
            </p>
            <p className="mt-4">
              For Apple&apos;s privacy policy, visit:{" "}
              <a
                href="https://www.apple.com/legal/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4ADE80] underline underline-offset-2"
              >
                apple.com/legal/privacy
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">10. Data Sharing</h2>
            <p>
              We do not share, sell, rent, trade, or otherwise disclose your information to
              third parties — because we do not collect any information about you in the first
              place. There is nothing to share.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">11. Your Rights</h2>
            <p>
              Because all data is stored locally on your device, you have complete control
              over it:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Delete all data:</strong> Go to Settings within
                the app and tap &quot;Clear All Data,&quot; or simply delete the app from your device.
                Deleting the app removes all associated data.
              </li>
              <li>
                <strong className="text-white">Export:</strong> Session data is stored in
                standard Apple SwiftData format accessible via iCloud backup if you have
                iCloud backup enabled.
              </li>
              <li>
                <strong className="text-white">No server-side data:</strong> Because we hold no
                data about you on our servers, there is nothing we can provide, correct, or
                delete on our end.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">12. Children&apos;s Privacy</h2>
            <p>
              Strike GOAT does not collect personal information from anyone, including children
              under 13. The app is intended for general audiences and is safe for young users
              from a data privacy standpoint, as no personal data is collected or transmitted.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">13. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. If we make material changes,
              we will update the &quot;Effective Date&quot; at the top of this policy and provide notice
              through an app update. Your continued use of Strike GOAT after any changes
              constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">14. Contact</h2>
            <p>
              If you have questions or concerns about this Privacy Policy, please contact us:
            </p>
            <div className="mt-4 rounded-xl border border-[#1F1F1F] bg-[#111111] p-4">
              <p><strong className="text-white">Alex Mitre</strong></p>
              <p className="mt-1">
                Email:{" "}
                <a href="mailto:vamosmexico2018.ahm@gmail.com" className="text-[#4ADE80] underline underline-offset-2">
                  vamosmexico2018.ahm@gmail.com
                </a>
              </p>
              <p className="mt-1 text-gray-400">Response time: within 48 hours</p>
            </div>
          </section>
        </div>

        {/* Footer links */}
        <div className="mt-16 flex flex-wrap gap-4 border-t border-[#1F1F1F] pt-8">
          <Link href="/" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Home
          </Link>
          <Link href="/data-protection" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Data Protection Policy
          </Link>
          <Link href="/support" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Support
          </Link>
        </div>
      </main>
    </div>
  );
}
