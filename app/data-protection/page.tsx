import Link from "next/link";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  path: "/data-protection",
  title: "Data Protection Policy — Strike GOAT",
  description:
    "GDPR-compliant data protection policy for Strike GOAT. Data controller: Alex Mitre. All data is processed locally on-device.",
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

export default function DataProtectionPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Nav />

      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">Legal</p>
          <h1 className="mt-3 text-4xl font-black text-white">Data Protection Policy</h1>
          <p className="mt-4 text-base text-gray-400">
            Last Updated: April 15, 2026 &nbsp;&middot;&nbsp; GDPR Compliant
          </p>
          <div className="mt-6 rounded-2xl border border-[#4ADE80]/20 bg-[#4ADE80]/5 p-4">
            <p className="text-sm font-semibold text-[#4ADE80]">Summary</p>
            <p className="mt-1 text-sm text-gray-400">
              Strike GOAT is a fully local application. We do not process personal data on
              any server. All user data remains on the device. This policy explains your
              rights under GDPR and other applicable data protection laws.
            </p>
          </div>
        </div>

        <div className="space-y-12 text-sm leading-7 text-gray-400">

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">1. Data Controller</h2>
            <p>
              The data controller responsible for the &quot;Strike Like the GOAT!&quot; mobile
              application is:
            </p>
            <div className="mt-4 rounded-xl border border-[#1F1F1F] bg-[#111111] p-4">
              <p><strong className="text-white">Alex Mitre</strong></p>
              <p className="mt-1">
                Email:{" "}
                <a href="mailto:vamosmexico2018.ahm@gmail.com" className="text-[#4ADE80] underline underline-offset-2">
                  vamosmexico2018.ahm@gmail.com
                </a>
              </p>
              <p className="mt-1 text-gray-400">
                For any data protection inquiries or to exercise your rights, contact us at
                the email above.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">2. Nature of Data Processing</h2>
            <p>
              Strike GOAT is designed as a privacy-first, fully offline application. The app
              functions entirely locally on your iPhone:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                All camera and LiDAR processing occurs on-device using Apple&apos;s ARKit and
                Vision framework.
              </li>
              <li>
                No personal data is transmitted to our servers — we do not operate any
                servers that receive user data.
              </li>
              <li>
                Session data (scores, technique metrics) is stored locally using Apple&apos;s
                SwiftData framework on your device only.
              </li>
              <li>
                No registration, account, or personal information is required or requested.
              </li>
            </ul>
            <p className="mt-4">
              Because we do not collect, process, or store personal data on any infrastructure
              we control, many standard data protection obligations (breach notification,
              data transfers, retention schedules) do not apply in the traditional sense.
              Your data controller, for the purposes of locally stored data, is effectively
              Apple Inc. via iOS system protections.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">3. Legal Basis for Processing (GDPR Article 6)</h2>
            <p>
              To the extent any processing of personal data occurs within the scope of our
              responsibility:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Article 6(1)(b) — Performance of a contract:</strong>{" "}
                The app analyzes your soccer technique as its core function. Camera and sensor
                access is strictly necessary to provide this service.
              </li>
              <li>
                <strong className="text-white">Article 6(1)(f) — Legitimate interests:</strong>{" "}
                Storing session history locally serves the user&apos;s legitimate interest in
                tracking their own progress.
              </li>
            </ul>
            <p className="mt-4">
              No consent-based processing is performed. No processing for marketing,
              profiling, or advertising purposes takes place.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">4. Categories of Data</h2>
            <p>
              The only data associated with your use of Strike GOAT is stored exclusively
              on your device:
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#1F1F1F]">
              <table className="w-full text-xs [overflow-wrap:anywhere] max-sm:[&_td]:px-1 max-sm:[&_th]:px-1">
                <thead>
                  <tr className="border-b border-[#1F1F1F] bg-[#111111]">
                    <th className="px-4 py-3 text-left font-semibold text-white">Data Type</th>
                    <th className="px-4 py-3 text-left font-semibold text-white">Location</th>
                    <th className="px-4 py-3 text-left font-semibold text-white">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F1F1F]">
                  <tr>
                    <td className="px-4 py-3 text-gray-400">Session scores &amp; metrics</td>
                    <td className="px-4 py-3 text-gray-400">Device (SwiftData)</td>
                    <td className="px-4 py-3 text-gray-400">Progress tracking</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-400">User name &amp; position</td>
                    <td className="px-4 py-3 text-gray-400">Device (UserDefaults)</td>
                    <td className="px-4 py-3 text-gray-400">Personalization</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-400">App preferences</td>
                    <td className="px-4 py-3 text-gray-400">Device (UserDefaults)</td>
                    <td className="px-4 py-3 text-gray-400">App configuration</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-400">Camera / LiDAR frames</td>
                    <td className="px-4 py-3 text-gray-400">In-memory only</td>
                    <td className="px-4 py-3 text-gray-400">Real-time analysis (never saved)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">5. Your Rights Under GDPR (Articles 15–22)</h2>
            <p>
              As a data subject, you have the following rights. Because all data is stored
              locally on your device, exercising these rights is primarily within your
              direct control:
            </p>

            <div className="mt-4 space-y-3">
              {[
                {
                  article: "Art. 15",
                  right: "Right of Access",
                  how: "All your data is on your device. Open the app's Settings to review session history and preferences.",
                },
                {
                  article: "Art. 16",
                  right: "Right to Rectification",
                  how: "Edit your name and preferences directly in the app's Settings.",
                },
                {
                  article: "Art. 17",
                  right: "Right to Erasure",
                  how: "Use Settings → Clear All Data within the app, or delete the app entirely. Both permanently remove all associated data.",
                },
                {
                  article: "Art. 18",
                  right: "Right to Restriction",
                  how: "You can stop using the app at any time. Data is only added when you actively use the app.",
                },
                {
                  article: "Art. 20",
                  right: "Right to Data Portability",
                  how: "Session data is stored in Apple's SwiftData format. It can be included in device backups via iCloud if you have backups enabled.",
                },
                {
                  article: "Art. 21",
                  right: "Right to Object",
                  how: "You may object to any processing by contacting us at vamosmexico2018.ahm@gmail.com. Given the local-only nature, we will clarify any concerns.",
                },
                {
                  article: "Art. 22",
                  right: "Automated Decision-Making",
                  how: "The app provides automated skill scores based on your technique. These are informational only and do not produce legal or significant effects.",
                },
              ].map((item) => (
                <div
                  key={item.article}
                  className="rounded-xl border border-[#1F1F1F] bg-[#111111] p-4"
                >
                  <div className="flex flex-col items-start gap-3 [overflow-wrap:anywhere] sm:flex-row">
                    <span className="mt-0.5 rounded-md bg-[#4ADE80]/10 px-2 py-0.5 text-[10px] font-bold text-[#4ADE80]">
                      {item.article}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{item.right}</p>
                      <p className="mt-1 text-gray-400">{item.how}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">6. Data Retention</h2>
            <p>
              Data stored on your device is retained for as long as the app is installed.
              You control retention entirely:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Delete individual sessions from within the app at any time.</li>
              <li>Use Settings → Clear All Data to delete all session history.</li>
              <li>Delete the app to permanently remove all data.</li>
            </ul>
            <p className="mt-4">
              We do not hold any data on our servers, so there is no server-side retention
              to manage or request deletion from.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">7. International Data Transfers</h2>
            <p>
              Because no personal data is transmitted to any server we control, there are
              no international data transfers to disclose. Your data never leaves your device
              through our application.
            </p>
            <p className="mt-4">
              If you use iCloud backup, Apple may store device backups in data centers
              in various jurisdictions per Apple&apos;s own data protection terms. This is governed
              by Apple&apos;s privacy policy, not ours.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">8. Security Measures</h2>
            <p>
              Your data is protected by the following security measures:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Device encryption:</strong> iOS encrypts data
                at rest when your device is locked (hardware-level AES encryption).
              </li>
              <li>
                <strong className="text-white">App sandboxing:</strong> iOS isolates app data
                so no other app can access Strike GOAT&apos;s local database.
              </li>
              <li>
                <strong className="text-white">Biometric access:</strong> If you use Face ID
                or Touch ID on your device, your data is protected by those mechanisms.
              </li>
              <li>
                <strong className="text-white">No network exposure:</strong> Data that never
                leaves your device cannot be intercepted in transit.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">9. Data Protection Officer</h2>
            <p>
              Given the nature of Strike GOAT as an individual developer&apos;s application that
              does not process personal data at scale, we are not required to appoint a
              formal Data Protection Officer. For any data protection matters, contact:
            </p>
            <div className="mt-4 rounded-xl border border-[#1F1F1F] bg-[#111111] p-4">
              <p><strong className="text-white">Alex Mitre</strong></p>
              <p className="mt-1 text-gray-400">Data Controller / Developer</p>
              <p className="mt-1">
                <a href="mailto:vamosmexico2018.ahm@gmail.com" className="text-[#4ADE80] underline underline-offset-2">
                  vamosmexico2018.ahm@gmail.com
                </a>
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">10. Right to Lodge a Complaint</h2>
            <p>
              If you believe your data protection rights have been violated, you have the
              right to lodge a complaint with a supervisory authority. In the European Union,
              you may contact your local Data Protection Authority (DPA). A list of EU DPAs
              is available at:{" "}
              <a
                href="https://edpb.europa.eu/about-edpb/about-edpb/members_en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4ADE80] underline underline-offset-2"
              >
                edpb.europa.eu
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-white">11. Updates to This Policy</h2>
            <p>
              We may update this Data Protection Policy to reflect changes in the app,
              applicable law, or our practices. The &quot;Last Updated&quot; date at the top of this
              page indicates when the most recent changes were made. Material changes will
              be communicated via an app update.
            </p>
          </section>
        </div>

        {/* Footer links */}
        <div className="mt-16 flex flex-wrap gap-4 border-t border-[#1F1F1F] pt-8">
          <Link href="/" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Home
          </Link>
          <Link href="/privacy" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Privacy Policy
          </Link>
          <Link href="/support" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Support
          </Link>
        </div>
      </main>
    </div>
  );
}
