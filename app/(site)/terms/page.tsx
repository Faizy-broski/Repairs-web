import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="17 December 2026">
      <p>
        These terms apply when you use this website or book a repair with {SITE.name}. By booking a repair you agree to
        them. Nothing in these terms affects your statutory rights as a consumer.
      </p>

      <h2>Bookings and quotes</h2>
      <ul>
        <li>Booking online is a request for a repair. We will contact you to confirm the price and timing before any work starts.</li>
        <li>Quotes are based on the information you give us. If we find a different or additional fault once we inspect the device, we will tell you and ask for your approval before carrying out extra work.</li>
        <li>Repair times are estimates. Some repairs depend on parts arriving from suppliers.</li>
      </ul>

      <h2>Before you hand over your device</h2>
      <ul>
        <li>Please back up your data. Repairs can occasionally result in data loss, and we cannot be responsible for data that was not backed up.</li>
        <li>Remove SIM and memory cards and any cases or accessories you wish to keep.</li>
        <li>Tell us your passcode only if the repair needs it to be tested, or remove it before drop-off.</li>
      </ul>

      <h2>Parts and warranty</h2>
      <p>
        We use genuine or high-quality compatible parts and will tell you which applies to your repair. Ask us about the
        warranty for your specific repair when you book; it covers the parts and work we provided, and does not cover new
        accidental damage, liquid damage or repairs carried out by anyone else after our repair.
      </p>

      <h2>Devices that cannot be repaired</h2>
      <p>
        Some faults, especially liquid and board damage, cannot always be fixed. If we cannot repair your device we will
        explain why and return it to you. A diagnostic fee may apply; we will tell you about it before we start.
      </p>

      <h2>Payment and collection</h2>
      <ul>
        <li>Payment is due when you collect your repaired device.</li>
        <li>We will let you know when your device is ready. Please collect it within 90 days. If a device is not collected after we have made reasonable attempts to contact you, we may dispose of it or sell it to recover our costs, as permitted by law.</li>
      </ul>

      <h2>Our liability</h2>
      <p>
        We take care of every device in our hands. We are responsible for loss or damage that is a foreseeable result of
        our failing to use reasonable care and skill, but not for pre-existing faults, faults unrelated to our repair, or
        data that was not backed up.
      </p>

      <h2>Using this website</h2>
      <p>
        We try to keep the information on this website accurate, but prices and services can change. Please contact us to
        confirm before visiting.
      </p>
    </LegalPage>
  );
}
