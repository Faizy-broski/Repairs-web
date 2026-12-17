import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="17 December 2026">
      <p>
        This policy explains what personal information {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through this
        website and in our shop, why we collect it, and the rights you have under UK data protection law (UK GDPR and the
        Data Protection Act 2018).
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Booking details</b> you enter in our repair form: your name, email address, phone number, preferred contact method, device type, brand and model, the repairs needed, any notes you add and your preferred drop-off time.</li>
        <li><b>Repair records</b> we create while working on your device: status updates, quotes and notes from our technicians.</li>
        <li><b>Messages</b> you send us by email, phone or WhatsApp.</li>
        <li><b>Basic technical data</b> such as your IP address, used briefly to stop spam and abuse of the booking form.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To quote for, carry out and track your repair, and to contact you about it.</li>
        <li>To send you a booking confirmation and updates on your repair status.</li>
        <li>To keep records we need for warranty, accounting and legal reasons.</li>
        <li>To protect the website from spam and misuse.</li>
      </ul>
      <p>
        Our lawful bases are performing a contract with you (your repair), our legitimate interests (running the business
        and keeping the site secure) and legal obligations (for example tax records). We do not sell your information or
        use it for third-party advertising.
      </p>

      <h2>Your device and your data</h2>
      <p>
        We only access the contents of your device where a repair or test requires it. We do not copy, keep or share your
        personal files except where you ask us to, for example for data recovery or transfer. We recommend backing up your
        device before any repair.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We use trusted service providers to run this website: website hosting, a secure database for bookings, and our
        email provider to send confirmations. They process data only on our instructions. The map on our website is
        provided by Google Maps, which may set its own cookies when it loads; see Google&apos;s privacy policy for details.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep booking and repair records for as long as we need them to provide your repair, honour any warranty and meet
        our legal and accounting obligations, then delete them.
      </p>

      <h2>Cookies</h2>
      <p>
        This website does not use advertising or tracking cookies. Our staff area uses a strictly necessary sign-in cookie,
        and the embedded Google Map may set cookies controlled by Google.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see the personal information we hold about you, to correct it, to delete it, or to object to or
        restrict how we use it. Contact us using the details below and we will respond within one month. If you are unhappy
        with how we handle your data, you can complain to the Information Commissioner&apos;s Office (ico.org.uk).
      </p>
    </LegalPage>
  );
}
