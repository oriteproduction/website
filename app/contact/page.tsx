"use client"

/* ==========================================================================
   ORITE PRODUCTION — CONTACT PAGE
   ==========================================================================

   HOW THIS FILE IS ORGANISED
   --------------------------
   The top half is CONTENT: every word, link, address and form option, in
   numbered "EDIT" blocks. That is the only part you normally touch.

   The bottom half (after the big "LAYOUT" line) is DESIGN. You shouldn't
   need to go there to change wording or details.

   EDIT 1 — Hero (the two tiles at the top)
   EDIT 2 — Get In Touch (locations, phone, email, working hours)
   EDIT 3 — Follow Us (the social links)
   EDIT 4 — The message form (services list + WhatsApp number)
   EDIT 5 — Find Us (the two maps)

   EDITING RULES THAT PREVENT ERRORS
   ---------------------------------
   • Only change text INSIDE the quote marks:  title: "Change only this bit",
   • Keep the comma at the end of each line.
   • An apostrophe is fine inside "double quotes":   "Let's go"  ✔
   • For a double quote, put a backslash first:      "The \"best\" shot"  ✔

   PAGE WIDTH
   ----------
   This page uses the same "container mx-auto px-4" wrapper as your Home,
   About and Services pages, so it lines up exactly with the header and
   footer at every screen size. Don't remove that wrapper.
   ========================================================================== */

import type React from "react"
import { useState } from "react"
import { MapPin, Phone, Mail, Send, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

/* --------------------------------------------------------------------------
   EDIT 1 — HERO (the two tiles at the very top)
   -------------------------------------------------------------------------- */
const HERO = {
  eyebrow: "Contact",
  title: "Contact Us",
  intro: "Have a project in mind? Get in touch with us to discuss how we can bring your vision to life.",
}

/* --------------------------------------------------------------------------
   EDIT 2 — GET IN TOUCH

   Each line below is its own "..." with a comma after it.
   To add a line, copy an existing one. To remove one, delete the line.
   -------------------------------------------------------------------------- */
const DETAILS = {
  title: "Get In Touch",

  locationsLabel: "Our Locations",
  mainOfficeLabel: "Main Office:",
  mainOfficeLines: ["Orchid Colony, Dhungeadda", "Chandragiri -14, Kathmandu, Nepal"],
  studiosLabel: "Orite Studios:",
  studiosLines: ["We are relocating and will open soon", "____ Kathmandu, Nepal"],

  phoneLabel: "Phone",
  phoneLines: ["+977 9843821246"],

  emailLabel: "Email",
  emailLines: ["info@oriteproductions.com"],

  hoursLabel: "Working Hours",
  hoursLines: ["Sunday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM"],
}

/* --------------------------------------------------------------------------
   EDIT 3 — FOLLOW US

   To change where an icon goes, change its "href".
   To remove one, delete its whole { ... }, block.
   -------------------------------------------------------------------------- */
const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/utdaayush/",
    path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
    rule: true,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/orite.production.np/",
    path: "M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z",
    rule: true,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@utdaayush",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/utdaayush/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "Linktree",
    href: "https://linktr.ee/oriteproduction",
    path: "M7.953 15.066c-.08.163-.08.324-.08.486.08.517.45.938.93.938.16 0 .32-.04.48-.12.08-.08.16-.12.24-.2.08-.08.16-.16.16-.24.08-.08.08-.16.08-.24.08-.16.08-.32.08-.44 0-.2-.08-.36-.16-.52-.08-.16-.24-.24-.4-.36-.16-.08-.32-.16-.48-.16-.08 0-.16.04-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.16.12-.08.08-.16.12-.16.2-.08.12-.08.24-.08.36-.08.04-.08.12-.08.2.08.04.08.12.08.2zm8.5-10.562c-.08-.04-.16-.08-.32-.08-.08 0-.16.04-.24.04-.08.04-.16.04-.24.08-.08.04-.16.08-.16.16-.08.04-.08.12-.16.2-.08.08-.08.16-.08.24v.12c0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.2.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16-.04.24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.04.08-.12.16-.2.08-.08.08-.16.08-.24 0-.04.08-.12.08-.2 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.2-.08-.08-.16-.12-.24-.16-.08.04-.16 0-.24 0zm-5.027-1.142c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04zm-6.332 3.971c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04zm11.36 3.971c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04zm-5.666 0c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04zm-5.666 0c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04zm2.833-3.97c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04zm0-3.971c-.08 0-.16 0-.24.04-.08 0-.16.04-.24.08-.08.04-.16.08-.24.16-.08.08-.08.16-.16.24-.08.08-.08.16-.08.24-.08.08-.08.16-.08.24 0 .08 0 .16.08.24 0 .08.08.16.08.24.08.08.08.16.16.24.08.08.16.12.24.16.08.04.16.08.24.08.08 0 .16.04.24.04.08 0 .16 0 .24-.04.08 0 .16-.04.24-.08.08-.04.16-.08.24-.16.08-.08.08-.16.16-.24 0-.08.08-.16.08-.24.08-.08.08-.16.08-.24 0-.08 0-.16-.08-.24 0-.08-.08-.16-.08-.24-.08-.08-.08-.16-.16-.24-.08-.08-.16-.12-.24-.16-.08-.04-.16-.08-.24-.08-.08-.04-.16-.04-.24-.04z",
  },
]

/* --------------------------------------------------------------------------
   EDIT 4 — THE MESSAGE FORM

   whatsappNumber → the number the message is sent to. Country code first,
                    no "+" and no spaces.  977 = Nepal.
   services       → the dropdown options.
                    "value" is what WhatsApp receives.
                    "label" is what the visitor sees.
                    To add one, copy a line. To remove one, delete it.
   -------------------------------------------------------------------------- */
const FORM = {
  title: "Send Us a Message",
  whatsappNumber: "9779843821246",
  submitLabel: "Send Message",
  sendingLabel: "Sending...",
  servicePlaceholder: "Select a service",
  labels: {
    name: "Your Name",
    email: "Email Address",
    phone: "Phone Number",
    service: "Service You're Interested In",
    subject: "Subject",
    message: "Your Message",
  },
  services: [
    { value: "branding", label: "Branding" },
    { value: "content", label: "Content Creation" },
    { value: "video", label: "Video Production" },
    { value: "post", label: "Post Production" },
    { value: "aerial", label: "Aerial Videography" },
    { value: "photography", label: "Photography" },
  ],
}

/* --------------------------------------------------------------------------
   EDIT 5 — FIND US (the two maps)

   To change a map, open Google Maps, press Share → Embed a map, copy the
   address inside src="..." and paste it below between the quote marks.
   -------------------------------------------------------------------------- */
const MAPS = {
  title: "Find Us",
  intro: "Visit our office in Kathmandu, Nepal",
  items: [
    {
      title: "Main Office",
      src: "https://www.google.com/maps/embed/v1/place?key=AIzaSyB2NIWI3Tv9iDPrlnowr_0ZqZWoAQydKJU&q=Orite%20Production%2C%20Kathmandu%2C%20Nepal&maptype=roadmap",
    },
    {
      title: "Orite Studios - New location soon!",
      src: "https://www.google.com/maps/embed/v1/place?key=AIzaSyB2NIWI3Tv9iDPrlnowr_0ZqZWoAQydKJU&q=Orite%20Production%2C%20Kathmandu%2C%20Nepal&maptype=roadmap",
    },
  ],
}

/* ==========================================================================
   ==========================================================================
   LAYOUT — everything below is design. You shouldn't need to edit it to
   change wording, details or form options.
   ==========================================================================
   ========================================================================== */

// The rounded tile used throughout the page
const TILE = "rounded-2xl border border-zinc-800 bg-zinc-950"

// One block in the "Get In Touch" tile
function DetailRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start">
      <span className="mr-4 mt-1 flex-shrink-0">{icon}</span>
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        {children}
      </div>
    </div>
  )
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    service: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleServiceChange = (value: string) => {
    setFormData((prev) => ({ ...prev, service: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const { name, email, phone, subject, service, message } = formData

    const whatsappMessage = `
Hello, I'm ${name}.

📧 Email: ${email}
📞 Phone: ${phone}
📌 Service: ${service}
📝 Subject: ${subject}

${message}
  `.trim()

    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappURL = `https://wa.me/${FORM.whatsappNumber}?text=${encodedMessage}`

    window.open(whatsappURL, "_blank")
  }

  return (
    <main className="min-h-screen bg-black text-white pt-24">
      {/* Same container as every other page, so the edges line up with the
          header and footer at all screen sizes. */}
      <div className="container mx-auto px-4">
        {/* ----------------------------- HERO ----------------------------- */}
        <section className="pt-6 sm:pt-10">
          <div className="grid gap-5 lg:grid-cols-3">
            <div
              className={`${TILE} lg:col-span-2 p-8 sm:p-10 flex flex-col justify-center gap-4 min-h-[180px] lg:min-h-[240px]`}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">{HERO.eyebrow}</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight">{HERO.title}</h1>
            </div>
            <div className="rounded-2xl border border-red-600 bg-red-600 p-8 sm:p-10 flex items-center">
              <p className="text-lg leading-relaxed text-white">{HERO.intro}</p>
            </div>
          </div>
        </section>

        {/* -------------------- FORM + DETAILS + SOCIALS ------------------- */}
        <section className="pt-5">
          <div className="grid gap-5 lg:grid-cols-3">
            {/* The form */}
            <div className={`${TILE} lg:col-span-2 p-8 sm:p-10 flex flex-col`}>
              <h2 className="text-2xl font-bold mb-6">{FORM.title}</h2>

              <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      {FORM.labels.name} <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-zinc-900 border-zinc-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      {FORM.labels.email} <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-zinc-900 border-zinc-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1">
                      {FORM.labels.phone}
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-zinc-900 border-zinc-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium mb-1">
                      {FORM.labels.service}
                    </label>
                    <Select value={formData.service} onValueChange={handleServiceChange}>
                      <SelectTrigger id="service" className="bg-zinc-900 border-zinc-800">
                        <SelectValue placeholder={FORM.servicePlaceholder} />
                      </SelectTrigger>
                      <SelectContent>
                        {FORM.services.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-1">
                    {FORM.labels.subject} <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-zinc-900 border-zinc-800"
                  />
                </div>

                <div className="flex flex-1 flex-col">
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    {FORM.labels.message} <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="bg-zinc-900 border-zinc-800 h-full min-h-[140px] resize-none"
                  />
                </div>

                <Button type="submit" className="bg-red-600 hover:bg-red-700 w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {FORM.sendingLabel}
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Send className="mr-2 h-4 w-4" /> {FORM.submitLabel}
                    </span>
                  )}
                </Button>
              </form>
            </div>

            {/* Details tile + Follow Us tile */}
            <div className="flex flex-col gap-5">
              <div className={`${TILE} p-8`}>
                <h2 className="text-2xl font-bold mb-6">{DETAILS.title}</h2>

                <div className="space-y-6">
                  <DetailRow icon={<MapPin className="h-6 w-6 text-red-500" />} title={DETAILS.locationsLabel}>
                    <p className="font-medium text-gray-300">{DETAILS.mainOfficeLabel}</p>
                    {DETAILS.mainOfficeLines.map((line, i) => (
                      <p key={i} className="text-gray-400">
                        {line}
                      </p>
                    ))}
                    <p className="font-medium text-gray-300 mt-2">{DETAILS.studiosLabel}</p>
                    {DETAILS.studiosLines.map((line, i) => (
                      <p key={i} className="text-gray-400">
                        {line}
                      </p>
                    ))}
                  </DetailRow>

                  <DetailRow icon={<Phone className="h-6 w-6 text-red-500" />} title={DETAILS.phoneLabel}>
                    {DETAILS.phoneLines.map((line, i) => (
                      <p key={i} className="text-gray-400">
                        {line}
                      </p>
                    ))}
                  </DetailRow>

                  <DetailRow icon={<Mail className="h-6 w-6 text-red-500" />} title={DETAILS.emailLabel}>
                    {DETAILS.emailLines.map((line, i) => (
                      <p key={i} className="text-gray-400">
                        {line}
                      </p>
                    ))}
                  </DetailRow>

                  <DetailRow icon={<Clock className="h-6 w-6 text-red-500" />} title={DETAILS.hoursLabel}>
                    {DETAILS.hoursLines.map((line, i) => (
                      <p key={i} className="text-gray-400">
                        {line}
                      </p>
                    ))}
                  </DetailRow>
                </div>
              </div>

              <div className={`${TILE} p-8`}>
                <h2 className="text-2xl font-bold mb-6">Follow Us</h2>
                <div className="flex flex-wrap gap-3">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="bg-zinc-800 hover:bg-red-600 transition-colors p-3 rounded-full"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fillRule={social.rule ? "evenodd" : undefined}
                          clipRule={social.rule ? "evenodd" : undefined}
                          d={social.path}
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------- MAPS ----------------------------- */}
        <section className="pt-16 sm:pt-24 pb-16 sm:pb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">{MAPS.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{MAPS.intro}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {MAPS.items.map((map) => (
              <div key={map.title} className={`${TILE} p-5 flex flex-col gap-4`}>
                <h3 className="text-xl font-semibold">{map.title}</h3>
                <div className="h-80 sm:h-96 bg-zinc-800 rounded-xl overflow-hidden">
                  <iframe
                    src={map.src}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={map.title}
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </section>
         {/* A subtle hairline that closes the page off above the footer. */}
        <div className="border-t border-zinc-800" />
      </div>
    </main>
  )
}