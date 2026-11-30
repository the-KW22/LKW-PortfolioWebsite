import type { ExperienceEntry } from "./types";

// Source: CV v6 (2026-11-30) and the project reports, section 10. Generic project names only, never client,
// clinic or brand names. Every figure must match the CV exactly.
// The 90% figure must always state its basis (replayed real conversations): spec section 4, 04 Experience.
export const experience: ExperienceEntry[] = [
  {
    id: "nm-media",
    kind: "work",
    role: "Junior Software Developer",
    organisation: "NM Media Sdn. Bhd.",
    period: "May 2026 – Oct 2026",
    points: [],
    projects: [
      {
        id: "ai-auto-reply",
        name: "AI Auto-Reply Platform",
        stack: [
          { name: "Next.js" },
          { name: "TypeScript" },
          { name: "Supabase" },
          { name: "OpenAI API", ai: true },
          { name: "GoHighLevel API" },
          { name: "Zod" },
          { name: "Vitest" },
        ],
        points: [
          "Built a multi-tenant LLM platform that replies to WhatsApp, SMS, email and Instagram leads, grounded in each client's own knowledge base, through a gated pipeline (draft, confidence score, risk check) that auto-sends, holds or escalates each reply.",
          "Built a Postgres job queue for LLM work (batches, retries, stuck-job recovery) and idempotent webhook ingestion with per-tenant rate limits, with each client's data kept separate by row-level security.",
          "Added per-evaluation token and cost tracking, so each reply's LLM spend is visible.",
        ],
        highlights: [
          {
            value: "90%+",
            label: "auto-reply rate on saved real lead conversations replayed through the production model",
          },
        ],
        story: {
          lead: "Every inbound lead message is drafted, scored and risk-checked before anything is sent.",
          paragraphs: [
            "Each client programme is an isolated tenant with its own knowledge base, prompts and thresholds. For every message the system runs single-purpose LLM calls: a draft grounded in that client's own documents, a server-computed confidence score and a business-risk check.",
            "A reply is eligible for an automatic send only when it passes both gates. Anything else is held or escalated to a staff member, with the draft and scores attached, so only about 1 in 10 messages needs a person, weekends included.",
            "LLM work runs on a Postgres job queue with batches, retries and stuck-job recovery. Webhooks are ingested idempotently with per-tenant rate limits, and row-level security keeps each client's data separate. Token and cost are tracked for every evaluation.",
          ],
          facts: [
            { value: "4", label: "channels: WhatsApp, SMS, email and Instagram" },
            { value: "3", label: "steps per reply: draft, confidence score, risk check" },
            { value: "~1 in 10", label: "messages needing a staff member, on the replayed conversations" },
          ],
        },
      },
      {
        id: "patient-portal",
        name: "Patient Portal and Clinician Admin",
        stack: [
          { name: "Next.js" },
          { name: "TypeScript" },
          { name: "Supabase" },
          { name: "Google Calendar API" },
          { name: "Zoom API" },
          { name: "GoHighLevel API" },
          { name: "OpenAI API", ai: true },
          { name: "Vercel" },
        ],
        points: [
          "Started from a plan-only brief and built a production portal for 80+ patients, mostly elderly with low digital literacy, designed for them with large text and touch targets, screen-reader labels and a single permanent sign-in link.",
          "Built online booking from clinicians' Google Calendar availability with automatic Zoom meetings, GoHighLevel workflow messaging and five scheduled reminder jobs.",
          "Added GPT-4o Vision to turn photos of paper health logs into readings, with per-field uncertainty flags and a patient review step before saving.",
        ],
        highlights: [{ value: "80+", label: "patients using the portal" }],
        story: {
          lead: "A portal for older patients, shaped around how they actually use a phone.",
          paragraphs: [
            "Patients log daily readings, follow a personalised guide and book follow-up consultations. Clinicians manage intake, schedule sessions and review progress. The work started from a brief with only a plan, and I owned planning, decisions, testing, deployment and ongoing fixes.",
            "Older users shaped the interface: large text, large touch targets, screen-reader labels and one permanent sign-in link instead of passwords. Booking reads each clinician's Google Calendar availability, creates the Zoom meeting automatically and sends messages through GoHighLevel workflows, with five scheduled jobs for reminders.",
            "Photos of paper health logs are read with GPT-4o Vision. Each field carries an uncertainty flag and the patient reviews the result before anything is saved. The schema changes through migrations, and automated tests cover the API and the main journeys.",
          ],
          facts: [
            { value: "800+", label: "automated tests (Vitest unit, Playwright end-to-end)" },
            { value: "72", label: "API routes" },
            { value: "34", label: "database migrations" },
            { value: "5", label: "scheduled reminder jobs" },
          ],
        },
      },
      {
        id: "social-media-platform",
        name: "Social Media Management Platform",
        stack: [
          { name: "Next.js" },
          { name: "TypeScript" },
          { name: "Supabase (pg_cron)" },
          { name: "Instagram Graph API" },
          { name: "Groq", ai: true },
          { name: "OpenAI", ai: true },
          { name: "Flask" },
        ],
        points: [
          "Built a multi-account Instagram analytics, scheduling and publishing platform that replaced manual Insights reporting and a paid scheduler, with retries, stuck-job recovery and per-attempt publish logs.",
          "Fixed a 10-day silent stop in scheduled metric collection after a database move, caused by mismatched secrets, a wrong database key and too-short timeouts, and added a daily Instagram token refresh.",
          "Added AI content tools (a script and caption generator built from top-performing Reels, and Reel transcription with Whisper), plus a metrics sweep that tracks 527 posts across 4 accounts within Meta's 200-calls-per-hour limit.",
        ],
        highlights: [
          {
            value: "702 → 6 MB",
            label: "analytics table after redesigning retention, so the platform stayed on Supabase's free tier",
          },
        ],
        story: {
          lead: "A free-tier quota and a silent outage shaped the design.",
          paragraphs: [
            "The platform covers analytics snapshots, a publishing scheduler, a weekly reporting view and an AI script generator for a social media agency's accounts. It replaced manual Insights reporting and a paid scheduler.",
            "When analytics snapshots reached 702 MB against Supabase's 500 MB free-tier limit and writes were blocked, I redesigned retention: hourly for each post's first 7 days, daily after. That cut the table to about 6 MB, so the platform could keep running on the free tier.",
            "After a database move, scheduled metric collection stopped silently for 10 days. I traced it to three layered faults (mismatched secrets, a wrong database key and too-short timeouts), fixed them and added a daily Instagram token refresh so it could not recur quietly.",
          ],
          facts: [
            { value: "527", label: "posts tracked" },
            { value: "4", label: "accounts" },
            { value: "200", label: "Meta calls per hour, the limit the metrics sweep stays within" },
          ],
        },
      },
      {
        id: "marketing-sites",
        name: "SEO Marketing Websites and Blog Admin",
        stack: [
          { name: "Astro" },
          { name: "React" },
          { name: "TypeScript" },
          { name: "Supabase" },
          { name: "Vercel AI Gateway", ai: true },
        ],
        points: [
          "Built two brand marketing sites in an Astro monorepo that replaced hosted funnel pages, with a shared Supabase blog backend, scheduled publishing and AI-assisted post suggestions and cover images.",
        ],
      },
      {
        id: "whatsapp-scheduler",
        name: "WhatsApp Community Scheduler",
        stack: [
          { name: "React" },
          { name: "Vite" },
          { name: "TypeScript" },
          { name: "Fastify" },
          { name: "pg-boss" },
          { name: "Prisma" },
          { name: "Supabase" },
          { name: "Telegram Bot API" },
        ],
        points: [
          "Extended and maintained an internal app that schedules and auto-sends WhatsApp community announcements and webinar reminder campaigns through a pg-boss job queue.",
          "Added operator alerting (Telegram disconnect alerts, a per-webinar reminder status board and a daily WhatsApp digest) and fixed WhatsApp pairing and reconnect failures.",
        ],
      },
    ],
  },
  {
    id: "elite-expo",
    kind: "work",
    role: "IT Intern",
    organisation: "Elite Expo Sdn Bhd",
    period: "Jun 2025 – Dec 2025",
    points: [
      "Maintained and developed exhibition WordPress websites with more than 200 pages, improving SEO and performance.",
      "Developed a WeChat Mini Program for customer engagement and enquiries, and ran email marketing (EDM) campaigns.",
    ],
  },
  {
    id: "tarumt",
    kind: "education",
    role: "Bachelor of Software Engineering",
    organisation: "Tunku Abdul Rahman University of Management and Technology (TARUMT)",
    period: "2021 – 2025",
    points: [],
    projects: [
      {
        id: "fyp-carpool",
        name: "Final Year Project: Campus Carpool and Social App",
        stack: [
          { name: "React Native" },
          { name: "Expo" },
          { name: "Firebase" },
          { name: "Firestore" },
          { name: "Google Places API" },
          { name: "Google Directions API" },
        ],
        points: [
          "Team project: a campus carpool and social mobile app. I built the carpooling module.",
          "Built trip posting and browsing: drivers set start and end points with Google Places search, date, time and free seats, and riders see the route on a map with distance and travel time (Google Directions API).",
          "Built joining and cancelling trips, with seat counts and passenger lists kept in Firestore, and let drivers see who has joined and delete their trip.",
        ],
        story: {
          lead: "A mobile app for campus carpooling, built as a team final year project.",
          paragraphs: [
            "The app combines carpooling with a social side, built with React Native (Expo) and Firebase for sign-in, data and photos. My part was the carpooling module.",
            "Drivers post a trip with start and end points chosen through Google Places search, a date, a time and the free seats. Riders browse trips and see the route on a map with distance and travel time from the Google Directions API.",
            "Riders join and cancel trips, and Firestore keeps the seat counts and passenger lists. Drivers see who has joined and can delete their trip. It is a prototype and has no automated tests.",
          ],
        },
      },
    ],
  },
];
