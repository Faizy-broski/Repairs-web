import { W } from "@/components/anim/Split";
import { SITE } from "@/lib/site";
import { MailSvg, PhoneSvg, PinSvg } from "./Icon";
import { BookingForm } from "./BookingForm";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="ellipse" id="ellipse" />
      <div className="wrap">
        <div className="sec-h rv">
          <span className="tag">Book a Repair</span>
          <h2 className="split"><W>Get in Touch With Us</W></h2>
          <p>Ready to get your device fixed? Book your repair online, contact our expert team for immediate assistance or visit our convenient location.</p>
        </div>
        <div className="cgrid">
          <div id="cinfo">
            <h3>Contact Information</h3>
            <div className="ci"><span className="ib"><PhoneSvg /></span><div><small>Phone</small><a href={SITE.phoneHref}><b>{SITE.phone}</b></a></div></div>
            <div className="ci"><span className="ib"><MailSvg /></span><div><small>Email</small><a href={`mailto:${SITE.email}`}><b>{SITE.email}</b></a></div></div>
            <div className="ci"><span className="ib"><PinSvg /></span><div><small>Location</small><b>{SITE.address}</b></div></div>
            <div className="ci">
              <span className="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg></span>
              <div><small>Hours</small><b>Mon – Fri: 9:00 AM – 7:00 PM<br />Saturday: 10:00 AM – 6:00 PM<br />Sunday: 12:00 PM – 5:00 PM</b></div>
            </div>
            <div className="urg">
              <h4>Need Urgent Help?</h4>
              <p>Chat with us on WhatsApp for immediate assistance and quick quotes.</p>
              <a className="wbtn" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" /></svg>Start WhatsApp Chat
              </a>
            </div>
          </div>
          <div>
            <div className="map" id="map">
              <iframe loading="lazy" title="FCL Tech Repair Center on Google Maps" referrerPolicy="no-referrer-when-downgrade" src={SITE.mapEmbed} />
              <div className="mlab"><b>FCL Tech Repair Center</b>60 Goring Rd, Worthing BN12 4AD<br /><a href={SITE.mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps →</a></div>
            </div>
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
