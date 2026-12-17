import { W } from "@/components/anim/Split";
import { SITE } from "@/lib/site";
import { BookingForm } from "./BookingForm";
import { MailSvg, PhoneSvg, PinSvg } from "./Icon";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="ellipse" id="ellipse" />
      <div className="wrap">
        <div className="sec-h rv">
          <span className="tag">Contact Us</span>
          <h2 className="split"><W>Get in Touch With Us</W></h2>
          <p>Ready to get your device fixed? Get a free quote below, call or message our team for immediate help, or visit us in store.</p>
        </div>
        <div className="cgrid">
          <div className="map" id="map">
            <iframe loading="lazy" title={`${SITE.name} on Google Maps`} referrerPolicy="no-referrer-when-downgrade" src={SITE.mapEmbed} />
            <div className="mlab"><b>{SITE.name}</b>{SITE.street}, {SITE.town} {SITE.postcode}<br /><a href={SITE.mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps →</a></div>
          </div>
          <div className="cform" id="quote">
            <BookingForm compact formId="contact-form" />
          </div>
          <div id="cinfo">
            <h3>Contact Information</h3>
            <div className="ci"><span className="ib"><PhoneSvg /></span><div><small>Phone</small><a href={SITE.phoneHref}><b>{SITE.phone}</b></a>{SITE.mobile && <><br /><a href={SITE.mobileHref}><b>{SITE.mobile}</b></a></>}</div></div>
            <div className="ci"><span className="ib"><MailSvg /></span><div><small>Email</small><a href={`mailto:${SITE.email}`}><b>{SITE.email}</b></a></div></div>
            <div className="ci"><span className="ib"><PinSvg /></span><div><small>Location</small><b>{SITE.address}</b></div></div>
            {SITE.hours && (
              <div className="ci">
                <span className="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg></span>
                <div><small>Hours</small><b>{SITE.hours.map((h, i) => <span key={h}>{i > 0 && <br />}{h}</span>)}</b></div>
              </div>
            )}
            <div className="urg">
              <h4>Need Urgent Help?</h4>
              {SITE.whatsapp ? (
                <>
                  <p>Chat with us on WhatsApp for immediate assistance and quick quotes.</p>
                  <a className="wbtn" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" /></svg>Start WhatsApp Chat
                  </a>
                </>
              ) : (
                <>
                  <p>Give us a call for immediate assistance and quick quotes, or just walk in.</p>
                  <a className="wbtn" href={SITE.phoneHref}><PhoneSvg />Call {SITE.phone}</a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
