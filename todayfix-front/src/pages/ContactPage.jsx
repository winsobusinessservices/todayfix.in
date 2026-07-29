import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm.jsx'

function ContactPage() {
  return (
    <section className="bg-accent py-10">
      <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-5">
          <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase text-primary">Contact Us</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">Talk to TodayFix.in</h1>
            <p className="mt-4 leading-7 text-muted">
              Reach the team for business listings, support, enquiry routing and marketplace
              partnership requests.
            </p>
            <div className="mt-6 grid gap-3">
              <ContactItem icon={Phone} label="Phone" value="08494939493" href="tel:08494939493" />
              <ContactItem icon={Phone} label="Phone" value="+91 9886457152" href="tel:+919886457152" />
              <ContactItem icon={Mail} label="Email" value="info@winsobusiness.com" href="mailto:info@winsobusiness.com" />
              <ContactItem
                icon={MapPin}
                label="Address"
                value="SY No.112, Ground Floor Hirandahalli Opp GHP School Virgonagar Bangalore 560049"
              />
            </div>
            <a
              href="https://wa.me/919886457152"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle size={18} /> WhatsApp Button
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
            <iframe
              title="TodayFix contact map"
              src="https://maps.google.com/maps?q=Virgonagar%20Bangalore%20560049&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-80 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-ink">Contact Form</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Send your requirement and the marketplace team will coordinate the next step.
          </p>
          <div className="mt-5">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactItem({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-3 rounded-lg bg-accent p-4">
      <Icon className="mt-0.5 text-primary" size={20} />
      <div>
        <p className="text-xs font-semibold uppercase text-muted">{label}</p>
        <p className="mt-1 text-sm font-semibold leading-6 text-ink">{value}</p>
      </div>
    </div>
  )

  return href ? <a href={href}>{content}</a> : content
}

export default ContactPage
