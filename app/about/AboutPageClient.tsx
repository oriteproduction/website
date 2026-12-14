"use client"

/* ==========================================================================
   ORITE PRODUCTION — ABOUT PAGE
   ==========================================================================

   HOW THIS FILE IS ORGANISED
   --------------------------
   The top half is CONTENT: every word, image and link on the page, in
   numbered "EDIT" blocks. That is the only part you normally touch.

   The bottom half (after the big "LAYOUT" line) is DESIGN. You shouldn't
   need to go there to change wording, pictures or links.

   EDIT 1 — Hero (title + intro)
   EDIT 2 — Our Story
   EDIT 3 — Our Mission
   EDIT 4 — Our Core Values
   EDIT 5 — Meet Our Team
   EDIT 6 — Our Equipment
   EDIT 7 — Final call to action + business card

   EDITING RULES THAT PREVENT ERRORS
   ---------------------------------
   • Only change text INSIDE the quote marks:  title: "Change only this bit",
   • Keep the comma at the end of each line.
   • An apostrophe is fine inside "double quotes":   "Let's go"  ✔
   • For a double quote, put a backslash first:      "The \"best\" shot"  ✔

   WHERE PICTURES COME FROM
   ------------------------
   Two different places, and both still work exactly as before:
   • Files in your own project, under /public — written with a leading
     slash, e.g.  "/images/design-mode/Collage_Orite.jpg"
   • Files in your GitHub thumbnails repo — written as just the file name,
     e.g.  "aayush3.png"  (the code adds the repo address for you)

   Which one is being used is marked on every image line below.

   PAGE WIDTH
   ----------
   This page uses the same "container mx-auto px-4" wrapper as your Home,
   Services and Contact pages, so it lines up exactly with the header and
   footer on every screen size. Don't remove that wrapper.
   ========================================================================== */

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

/* --------------------------------------------------------------------------
   WHERE YOUR GITHUB PICTURES LIVE
   -------------------------------------------------------------------------- */
const IMAGE_BASE = "https://raw.githubusercontent.com/oriteproduction/thumbnails/main"

/* --------------------------------------------------------------------------
   EDIT 1 — HERO (the two tiles at the very top)
   -------------------------------------------------------------------------- */
const HERO = {
  eyebrow: "About",
  title: "About Orite Production",
  intro:
    "We are a creative multimedia production company based in Nepal, dedicated to bringing your vision to life through compelling visual storytelling.",
}

/* --------------------------------------------------------------------------
   EDIT 2 — OUR STORY

   Add or remove a paragraph by adding or removing a line in "paragraphs".
   Each paragraph is its own "...", with a comma after it.
   -------------------------------------------------------------------------- */
const STORY = {
  title: "Our Story",
  image: "drone4.jpg", // from your GitHub thumbnails repo
  imageAlt: "Orite Production Team",
  paragraphs: [
    "Founded in Nepal with a passion for visual storytelling, Orite Production has grown into a full-service multimedia production company. Our journey began with a simple belief: every brand, every story, deserves to be told with creativity and precision.",
    "Over the years, we've collaborated with businesses of all sizes, from local startups to international brands, helping them connect with their audiences through powerful visual content.",
    "Today, we continue to push creative boundaries, embracing new technologies and techniques to deliver exceptional multimedia experiences that captivate and inspire.",
  ],
}

/* --------------------------------------------------------------------------
   EDIT 3 — OUR MISSION
   -------------------------------------------------------------------------- */
const MISSION = {
  title: "Our Mission",
  image: "stupa1.jpg", // from your GitHub thumbnails repo
  imageAlt: "Our Mission",
  paragraphs: [
    "At Orite Production, our mission is to transform ideas into impactful visual experiences that resonate with audiences and achieve our clients' objectives.",
    "We believe in the power of storytelling to connect, inspire, and drive action. Every project we undertake is approached with creativity, technical excellence, and a deep understanding of our clients' needs.",
    "We're committed to pushing creative boundaries while maintaining the highest standards of quality and professionalism in everything we do.",
  ],
}

/* --------------------------------------------------------------------------
   EDIT 4 — OUR CORE VALUES

   Six tiles in a grid. Add or remove one and the grid rearranges itself.
   Every tile turns red when the mouse is over it, so no tile is singled out.
   -------------------------------------------------------------------------- */
const VALUES = {
  title: "Our Core Values",
  items: [
    {
      title: "Creativity",
      description:
        "We approach every project with fresh ideas and innovative thinking to create unique and impactful content.",
    },
    {
      title: "Excellence",
      description:
        "We are committed to delivering the highest quality in everything we do, from concept to final delivery.",
    },
    {
      title: "Collaboration",
      description:
        "We believe in working closely with our clients, understanding their vision and bringing it to life together.",
    },
    {
      title: "Integrity",
      description: "We operate with honesty, transparency, and ethical practices in all our business relationships.",
    },
    {
      title: "Adaptability",
      description:
        "We embrace change and continuously evolve our skills and techniques to stay at the forefront of the industry.",
    },
    {
      title: "Passion",
      description: "We are driven by our love for visual storytelling and the impact it can have on audiences.",
    },
  ],
}

/* --------------------------------------------------------------------------
   EDIT 5 — MEET OUR TEAM

   image → file name in your GitHub thumbnails repo. Portraits are shown
           in a circle, exactly as on the current site.
   link  → optional. Leave the line out entirely for someone with no page.
           Use "/aayushtiwari" for a page on your own site, or a full
           address like "https://www.roshant.com.np/" for an outside site.
   linkLabel → the small red link under the bio. Only shows if "link" is set.
   -------------------------------------------------------------------------- */
const TEAM = {
  title: "Meet Our Team",
  intro:
    "Behind every successful project is our team of passionate creatives, technical experts, and production professionals dedicated to bringing your vision to life.",
  members: [
    {
      name: "Aayush Tiwari",
      role: "Creative Director",
      image: "aayush3.png",
      bio: "With a keen eye for visual storytelling and creative direction, Aayush leads our team with vision and expertise.",
      link: "/aayushtiwari",
      linkLabel: "View profile",
    },
    {
      name: "Garima Khanal",
      role: "Production Manager",
      image: "garima.png",
      bio: "Garima keeps every production running on time and on budget, coordinating crew, schedules and clients from the first call through to final delivery.",
    },
    {
      name: "Shishir Thapa",
      role: "Videographer",
      image: "shishir.png",
      bio: "Shishir brings stories to life through his lens, capturing powerful visuals with precision and creativity.",
    },
    {
      name: "Roshan Thapa",
      role: "Post Production",
      image: "roshan.png",
      bio: "Roshan's technical expertise and creative approach ensure that every project is polished to perfection.",
      link: "https://www.roshant.com.np/",
      linkLabel: "Visit site",
    },
    {
      name: "Sijan Khadka",
      role: "Freelance Editor",
      image: "sijan.png",
      bio: "Sijan Khadka combines expert video editing with dynamic animation to craft visually engaging stories that captivate and communicate.",
    },
  ],
}

/* --------------------------------------------------------------------------
   EDIT 6 — OUR EQUIPMENT

   One tile per category. Each piece of kit is its own "..." with a comma.
   -------------------------------------------------------------------------- */
const EQUIPMENT = {
  title: "Our Equipment",
  intro: "We use state-of-the-art equipment to ensure the highest quality production for all our projects.",
  categories: [
    { category: "Cameras", items: ["Sony A7iii", "Sony A7iv", "Sony A7c2", "GoPro Hero 7", "Sony Alpha Series"] },
    { category: "Aerial", items: ["DJI Mavic Air 2S", "DJI Avata 2", "DJI Drone"] },
    {
      category: "Audio",
      items: ["Saramonic Blink500 B2", "DJI Mic mini", "Boya Boom Mic", "Zoom f5 Recorder", "Wireless Lavalier Systems"],
    },
    { category: "Lighting", items: ["Aputure 200d", "Aputure Tube t2c", "Godox Flash Series", "Aputure MC"] },
    { category: "Support", items: ["Zhiyun Weebil Lab", "Zhiyun Weebil S", "Video Tripods", "C Stands"] },
    {
      category: "Post-Production",
      items: ["Adobe Creative Suite", "DaVinci Resolve Studio", "Envato Elements", "Epidemic Sounds"],
    },
  ],
}

/* --------------------------------------------------------------------------
   EDIT 7 — FINAL CALL TO ACTION + BUSINESS CARD

   The card flips on hover (desktop) or when held down (phones).
   Both card images come from your own project (/public).
   -------------------------------------------------------------------------- */
const CTA = {
  title: "Ready to Work With Us?",
  body: "Let's create something amazing together. Contact us to discuss your vision.",
  primaryButtonLabel: "Get in Touch",
  primaryButtonHref: "/contact",
  secondaryButtonLabel: "Meet the Creative Director",
  secondaryButtonHref: "/aayushtiwari",
  cardFront: "/images/design-mode/cardfront.jpg", // from your own project (/public)
  cardBack: "/images/design-mode/cardback.jpg", // from your own project (/public)
  cardHint: "Hover to flip the card",
}

/* ==========================================================================
   ==========================================================================
   LAYOUT — everything below is design. You shouldn't need to edit it to
   change wording, pictures or links.
   ==========================================================================
   ========================================================================== */

// Picture paths starting with "/" are your own project files and are used
// as they are. Anything else is treated as a file in the thumbnails repo.
const imageUrl = (path: string) => (path.startsWith("/") ? path : `${IMAGE_BASE}/${path}`)

// The rounded tile used throughout the page
const TILE = "rounded-2xl border border-zinc-800 bg-zinc-950"

export default function AboutPageClient() {
  return (
    <main className="min-h-screen bg-black text-white pt-24">
      {/* Same container as every other page, so the edges line up with the
          header and footer at all screen sizes. */}
      <div className="container mx-auto px-4">
        {/* ------------- HERO + STORY + MISSION (the bento grid) ------------- */}
        <section className="pt-6 sm:pt-10">
          {/* Row 1 — title tile + red intro tile */}
          <div className="grid gap-5 lg:grid-cols-3">
            <div
              className={`${TILE} lg:col-span-2 p-8 sm:p-10 flex flex-col justify-center gap-4 min-h-[200px] lg:min-h-[280px]`}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">{HERO.eyebrow}</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight">{HERO.title}</h1>
            </div>
            <div className="rounded-2xl border border-red-600 bg-red-600 p-8 sm:p-10 flex items-center">
              <p className="text-lg leading-relaxed text-white">{HERO.intro}</p>
            </div>
          </div>

          {/* Row 2 — Story | the two collages | Mission */}
          <div className="grid gap-5 lg:grid-cols-3 mt-5">
            <div className={`${TILE} p-8 flex flex-col gap-4`}>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{STORY.title}</h2>
              {STORY.paragraphs.map((text, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-gray-400">
                  {text}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-5 order-first lg:order-none">
              <div className="relative h-56 lg:h-1/2 lg:min-h-[200px] overflow-hidden rounded-2xl group">
                <Image
                  src={imageUrl(STORY.image)}
                  alt={STORY.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
              </div>
              <div className="relative h-56 lg:h-1/2 lg:min-h-[200px] overflow-hidden rounded-2xl group">
                <Image
                  src={imageUrl(MISSION.image)}
                  alt={MISSION.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
              </div>
            </div>

            <div className={`${TILE} p-8 flex flex-col gap-4`}>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{MISSION.title}</h2>
              {MISSION.paragraphs.map((text, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-gray-400">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------- VALUES ----------------------------- */}
        <section className="pt-16 sm:pt-24">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">{VALUES.title}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.items.map((value) => (
              <div
                key={value.title}
                className={`${TILE} group p-7 flex flex-col gap-3 min-h-[180px] transition-colors duration-300 hover:border-red-600 hover:bg-red-600`}
              >
                <span className="text-xl font-bold">{value.title}</span>
                <span className="text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-red-100">
                  {value.description}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------ TEAM ------------------------------ */}
        <section className="pt-16 sm:pt-24">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{TEAM.title}</h2>
          <p className="max-w-2xl text-base leading-relaxed text-gray-400 mb-8">{TEAM.intro}</p>

          {/* Five across on desktop. For three-then-two instead, change
              lg:grid-cols-5  to  lg:grid-cols-3 */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {TEAM.members.map((member) => {
              // The whole tile is a link when the member has one
              const inner = (
                <>
                  <span className="relative block h-24 w-24 overflow-hidden rounded-full">
                    <Image src={imageUrl(member.image)} alt={member.name} fill sizes="96px" className="object-cover" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-bold">{member.name}</span>
                    <span className="text-sm text-red-500">{member.role}</span>
                  </span>
                  <span className="text-[13px] leading-relaxed text-gray-400">{member.bio}</span>
                  {member.link && (
                    <span className="mt-auto pt-2 text-sm font-semibold text-red-500">{member.linkLabel} →</span>
                  )}
                </>
              )

              return member.link ? (
                <Link
                  key={member.name}
                  href={member.link}
                  target={member.link.startsWith("http") ? "_blank" : undefined}
                  rel={member.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`${TILE} p-7 flex flex-col gap-4 transition-colors duration-300 hover:border-red-500/60`}
                >
                  {inner}
                </Link>
              ) : (
                <div key={member.name} className={`${TILE} p-7 flex flex-col gap-4`}>
                  {inner}
                </div>
              )
            })}
          </div>
        </section>

        {/* ---------------------------- EQUIPMENT --------------------------- */}
        <section className="pt-16 sm:pt-24">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{EQUIPMENT.title}</h2>
          <p className="max-w-2xl text-base leading-relaxed text-gray-400 mb-8">{EQUIPMENT.intro}</p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT.categories.map((group) => (
              <div key={group.category} className={`${TILE} p-7 flex flex-col gap-3`}>
                <h3 className="text-xl font-bold">{group.category}</h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-gray-400">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------ CTA + BUSINESS CARD --------------------- */}
        <section className="pt-16 sm:pt-24 pb-16 sm:pb-20">
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Red tile */}
            <div className="rounded-2xl border border-red-800 bg-red-800 p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">{CTA.title}</h2>
                <p className="text-lg leading-relaxed text-red-100">{CTA.body}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link href={CTA.primaryButtonHref}>
                  <Button size="lg" className="w-full sm:w-auto bg-white text-red-700 hover:bg-gray-100">
                    {CTA.primaryButtonLabel}
                  </Button>
                </Link>
                <Link href={CTA.secondaryButtonHref}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-red-700 bg-transparent"
                  >
                    {CTA.secondaryButtonLabel}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Business card tile — the 3D flip, same as before */}
            <div className={`${TILE} p-8 flex flex-col items-center justify-center gap-5`}>
              <div className="perspective-1000 w-full max-w-[30rem]">
                <div className="flip-card w-full">
                  <div className="flip-card-inner relative w-full aspect-[2/1] preserve-3d transition-transform duration-700">
                    {/* Front */}
                    <div className="flip-card-front absolute inset-0 h-full w-full backface-hidden overflow-hidden rounded-lg shadow-2xl">
                      <Image
                        src={imageUrl(CTA.cardFront)}
                        alt="Business Card Front"
                        fill
                        sizes="(max-width: 1024px) 90vw, 480px"
                        className="object-cover"
                      />
                    </div>
                    {/* Back */}
                    <div className="flip-card-back absolute inset-0 h-full w-full backface-hidden rotate-y-180 overflow-hidden rounded-lg shadow-2xl">
                      <Image
                        src={imageUrl(CTA.cardBack)}
                        alt="Business Card Back"
                        fill
                        sizes="(max-width: 1024px) 90vw, 480px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <span className="text-sm text-gray-500">{CTA.cardHint}</span>
            </div>
          </div>
        </section>

        {/* A subtle hairline that closes the page off above the footer. */}
        <div className="border-t border-zinc-800" />
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .flip-card-inner:hover {
          transform: rotateY(180deg);
        }
        @media (max-width: 768px) {
          .flip-card-inner {
            cursor: pointer;
          }
          .flip-card-inner:active {
            transform: rotateY(180deg);
          }
        }
      `}</style>
    </main>
  )
}