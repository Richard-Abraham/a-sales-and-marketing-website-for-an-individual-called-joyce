/**
 * Generated site data — source of truth for static rendering.
 * Re-run the builder to regenerate this file with updated content.
 */

export const SITE_NAME = "A sales and marketing website for an individual called Joyce";

export interface PageData {
  title: string;
  slug: string;
  /** Derived URL path (Plan 014) — equals slug for a top-level page, "parentSlug/slug" for a
   *  subpage (e.g. "services/branding"). Routing matches on this, not slug. */
  path: string;
  excerpt: string | null;
  layout: Record<string, unknown>[];
}

export interface SiteIdentityData {
  navVariant: string;
  /** children (Plan 014): subpages of this top-level page, when it has any — the nav renders
   *  them as a dropdown instead of a flat link. */
  navLinks: { label: string; url: string; children?: { label: string; url: string }[] }[];
  navCtaButtons: { label: string; url: string }[];
  footerLinks: { label: string; url: string }[];
  footerText: string;
  footerVariant: string;
  logoUrl?: string;
}

export const SITE_PAGES: PageData[] = [
  {
    "title": "Home",
    "slug": "home",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-split-actions",
        "props": {
          "eyebrow": "Sales and marketing partner",
          "heading": "Grow with Joyce Tech Smart ",
          "subheading": "Practical strategy, sharper messaging, and hands-on execution that turns attention into leads and conversions.",
          "primaryLabel": "Book a consultation",
          "primaryHref": "/book-consultation",
          "secondaryLabel": "See how it works",
          "secondaryHref": "/services",
          "imageAlt": "professional business consultation",
          "imageSrc": "/images/19iufuv.jpg"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "logo-marquee",
        "props": {
          "heading": "Trusted by Growth-Minded Teams",
          "logos": [
            {
              "name": "Client logo 1",
              "imageSrc": "/images/16579h8.jpg"
            },
            {
              "name": "Client logo 2",
              "imageSrc": "/images/16579h8.jpg"
            },
            {
              "name": "Client logo 3",
              "imageSrc": "/images/16579h8.jpg"
            },
            {
              "name": "Client logo 4",
              "imageSrc": "/images/16579h8.jpg"
            },
            {
              "name": "Client logo 5",
              "imageSrc": "/images/16579h8.jpg"
            },
            {
              "name": "Client logo 6",
              "imageSrc": "/images/16579h8.jpg"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "stats-inline",
        "props": {
          "heading": "Trusted at scale",
          "stats": [
            {
              "value": "10k+",
              "label": "Customers"
            },
            {
              "value": "99.9",
              "suffix": "%",
              "label": "Uptime"
            },
            {
              "value": "50",
              "suffix": "+",
              "label": "Countries"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-cards-3",
        "props": {
          "eyebrow": "Core Services",
          "heading": "Sales and marketing that drives growth",
          "subheading": "Three focused services to sharpen your message, attract the right buyers, and turn interest into qualified opportunities.",
          "items": [
            {
              "icon": "rocket",
              "title": "Sales Strategy",
              "body": "Practical sales plans built around your targets, pipeline, and buyer journey. Joyce helps you focus on what moves prospects from interest to action."
            },
            {
              "icon": "sparkles",
              "title": "Campaign Support",
              "body": "Marketing support that keeps your messaging clear and consistent across content, outreach, and promotions. Built to create demand, not noise."
            },
            {
              "icon": "shield",
              "title": "Lead Generation",
              "body": "Targeted lead generation that connects you with the right customers. Joyce aligns outreach and sales efforts to produce measurable results."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-grid",
        "props": {
          "eyebrow": "Client Results",
          "heading": "What Clients Achieved",
          "subheading": "Real feedback from businesses that wanted stronger visibility, better campaigns, and a clearer path to sales growth.",
          "items": [
            {
              "quote": "Joyce sharpened our message and rebuilt our outreach around real buyer needs. Our pipeline is healthier, and the right enquiries are coming through.",
              "name": "Alicia Grant",
              "role": "Managing Director, B2B Services",
              "avatarSrc": "/images/1pgxeoy.jpg"
            },
            {
              "quote": "We were busy, but not converting. Joyce helped us focus on the campaigns that mattered, and our lead quality improved almost immediately.",
              "name": "Marcus Lee",
              "role": "Founder, Professional Services",
              "avatarSrc": "/images/1lmlroy.jpg"
            },
            {
              "quote": "Her strategy made our offer easier to understand and easier to buy. Sales conversations are smoother, and prospects arrive better informed.",
              "name": "Priya Shah",
              "role": "Commercial Director, SaaS",
              "avatarSrc": "/images/1lmlroy.jpg"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "comparison-two-col",
        "props": {
          "heading": "Why Joyce Tech Smart",
          "leftTitle": "DIY or scattered selling",
          "rightTitle": "With Joyce Tech Smart",
          "leftItems": [
            "Activity without a clear lead strategy.",
            "Mixed messages that confuse buyers.",
            "Marketing and sales working in silos.",
            "Time lost on tactics that do not convert."
          ],
          "rightItems": [
            "Messaging that makes your offer easy to choose.",
            "Practical strategy built around real business goals.",
            "Outreach, content, and sales aligned for conversions."
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-accordion",
        "props": {
          "heading": "Common Questions",
          "items": [
            {
              "question": "Who does Joyce help?",
              "answer": "Joyce works with businesses that need sharper sales and marketing to drive real enquiries, better leads, and more conversions—not just more noise."
            },
            {
              "question": "What services are offered?",
              "answer": "Support is tailored to your goals: strategy, messaging, outreach, content direction, and sales alignment that helps buyers understand why you’re the right choice."
            },
            {
              "question": "How does engagement usually start?",
              "answer": "It begins with a focused conversation about your goals, current challenges, and what is slowing growth. From there, Joyce maps the next best steps and a practical plan."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-gradient",
        "props": {
          "eyebrow": "Book a Consultation",
          "heading": "Turn Interest Into Revenue",
          "subheading": "If you need sharper messaging, better leads, and a plan that drives real sales, Joyce Tech Smart is ready to help.",
          "primaryLabel": "Request a Call",
          "primaryHref": "/contact",
          "secondaryLabel": "See Services",
          "secondaryHref": "/services"
        }
      }
    ],
    "path": "home"
  },
  {
    "title": "Services",
    "slug": "services",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-centered",
        "props": {
          "eyebrow": "Services",
          "heading": "Sales and marketing that drives growth",
          "subheading": "Clear strategy, sharp messaging, and hands-on support to turn attention into leads and conversions.",
          "primaryLabel": "See services",
          "primaryHref": "/services",
          "align": "center"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-tool-grid",
        "props": {
          "calcTitle": "Sales Strategy Calculator",
          "calcDescription": "Estimate the revenue impact of a sharper sales plan. Joyce helps you focus on the actions that move deals forward, not busywork.",
          "findTitle": "Marketing Service Finder",
          "findDescription": "Match your goals to the right support. From messaging to lead generation, Joyce builds around what your business needs next.",
          "badgeTitle": "What Joyce Delivers",
          "badgeDescription": "Practical support that connects strategy, messaging, and follow-through. Built to attract better leads and turn interest into action.",
          "badgeFeatures": [
            "Sales strategy that prioritizes qualified opportunities",
            "Messaging that makes your offer easier to choose",
            "Lead generation built for real conversations",
            "Campaign optimization focused on conversion",
            "Hands-on support that stays responsive and direct"
          ],
          "primaryLabel": "View Services",
          "primaryHref": "/services"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "content-columns",
        "props": {
          "heading": "How We Work",
          "columns": [
            {
              "heading": "Discover the gap",
              "body": "We start with a focused conversation about your goals, current sales process, and where leads are getting stuck. That gives us a clear picture of what needs to change."
            },
            {
              "heading": "Build the plan",
              "body": "Joyce shapes a practical strategy around your business goals, stronger messaging, and the right outreach. Every recommendation is tied to revenue, not busywork."
            },
            {
              "heading": "Execute and refine",
              "body": "We put the work into action, keep communication direct, and adjust quickly based on what the market is telling us. You get a hands-on partner, not a distant advisor."
            },
            {
              "heading": "Track real results",
              "body": "We review performance clearly, so you can see what is generating leads, conversions, and growth. The focus stays on progress you can measure and act on."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-accordion",
        "props": {
          "eyebrow": "Delivery Process",
          "heading": "From goals to measurable growth",
          "subheading": "A clear, hands-on process that turns your message, outreach, and sales activity into qualified leads and stronger results.",
          "items": [
            {
              "title": "01. Define the target",
              "body": "We start with your goals, ideal customers, and sales priorities, so every move is tied to growth, not guesswork."
            },
            {
              "title": "02. Sharpen the message",
              "body": "Joyce shapes clear, compelling messaging that explains what you do, why it matters, and why buyers should choose you."
            },
            {
              "title": "03. Build the campaign",
              "body": "We create a practical plan for outreach, content, and follow-up that supports real lead generation and conversions."
            },
            {
              "title": "04. Launch and optimize",
              "body": "Joyce stays close to execution, tracking response, refining the approach, and improving what actually drives results."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-cards",
        "props": {
          "heading": "Service Feedback",
          "testimonials": [
            {
              "quote": "Joyce sharpened our messaging fast, then backed it with a practical plan that brought in better-fit leads within weeks.",
              "authorName": "Maya Chen",
              "authorRole": "Founder, B2B Services"
            },
            {
              "quote": "Response times were excellent, the communication was direct, and every recommendation tied back to revenue. No fluff, just progress.",
              "authorName": "Daniel Reed",
              "authorRole": "Marketing Director, SaaS Company"
            },
            {
              "quote": "We finally had a clear story customers could understand and act on. Sales conversations became smoother, and conversions improved.",
              "authorName": "Priya Nair",
              "authorRole": "Operations Lead, Professional Services"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "comparison-cards",
        "props": {
          "heading": "Engagement Options",
          "columns": [
            {
              "name": "Advisory Sprint",
              "highlighted": false
            },
            {
              "name": "Growth Partner",
              "highlighted": true
            },
            {
              "name": "Done-With-You Support",
              "highlighted": false
            }
          ],
          "rows": [
            {
              "feature": "Best for",
              "values": [
                "Teams that need sharper sales and marketing direction fast.",
                "Businesses ready to turn strategy into consistent lead generation.",
                "Founders who want hands-on support without a full agency lock-in."
              ]
            },
            {
              "feature": "What you get",
              "values": [
                "Clear messaging, priority opportunities, and an action plan.",
                "Messaging, strategy, execution support, and performance check-ins.",
                "Targeted help with campaigns, content, and sales follow-through."
              ]
            },
            {
              "feature": "Focus",
              "values": [
                "Clarify what to say and where to focus first.",
                "Align outreach, content, and sales around growth goals.",
                "Improve the pieces that block leads and conversions."
              ]
            },
            {
              "feature": "Working style",
              "values": [
                "Fast, focused, and decision-ready.",
                "Direct, responsive, and closely involved.",
                "Practical collaboration with Joyce in the mix."
              ]
            },
            {
              "feature": "Outcome",
              "values": [
                "A stronger message and a clear next move.",
                "More qualified leads and a better conversion path.",
                "Better execution that supports real commercial progress."
              ]
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-split",
        "props": {
          "heading": "Service FAQs",
          "subheading": "Straight answers on what Joyce delivers, how long it takes, and what you need to get moving. Built to remove guesswork and keep the work commercial.",
          "items": [
            {
              "question": "What does Joyce actually deliver?",
              "answer": "You get clear messaging, a practical sales and marketing plan, and hands-on execution support focused on leads, conversions, and steady growth."
            },
            {
              "question": "How long does a typical project take?",
              "answer": "Most projects start with a focused discovery phase, then move into strategy and delivery. Timelines depend on scope, but Joyce keeps the work moving quickly and transparently."
            },
            {
              "question": "What results should I expect?",
              "answer": "Expect sharper positioning, better buyer conversations, and marketing that works harder for revenue. The goal is measurable progress, not busy work."
            },
            {
              "question": "What do I need to provide to start?",
              "answer": "A short briefing on your goals, current challenges, and any existing materials helps Joyce move fast. From there, she fills the gaps and shapes the plan."
            },
            {
              "question": "Can Joyce work with our existing team?",
              "answer": "Yes. Joyce can plug into your current sales or marketing setup and improve the message, direction, and execution without disrupting what already works."
            },
            {
              "question": "Is this just strategy, or does Joyce help implement too?",
              "answer": "Both. Joyce offers practical strategy and can help carry it through into content, outreach, and sales activity so the work turns into real momentum."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-split",
        "props": {
          "heading": "Request a Proposal",
          "description": "Bring Joyce in for a focused proposal built around your goals, your market, and the results you need. Get clear next steps, sharper messaging, and a practical plan to turn interest into leads.",
          "primaryLabel": "Request Your Proposal",
          "primaryHref": "/contact"
        }
      }
    ],
    "path": "services"
  },
  {
    "title": "Pricing",
    "slug": "pricing",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-minimal",
        "props": {
          "eyebrow": "Pricing",
          "heading": "Straightforward plans, tailored to you",
          "subheading": "Choose the support that fits your growth stage. Joyce builds practical sales and marketing plans that focus on leads, conversions, and clear results.",
          "primaryLabel": "View pricing",
          "primaryHref": "/pricing",
          "align": "center"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "pricing-tiers-highlighted",
        "props": {
          "eyebrow": "Service Packages",
          "heading": "Support that drives sales",
          "subheading": "Choose the level of hands-on support your growth needs. Every package is built to sharpen your message, align your activity, and move leads toward action.",
          "items": [
            {
              "name": "Starter Strategy",
              "price": "From $750",
              "period": "per month",
              "description": "For businesses that need clarity and a practical sales and marketing plan.",
              "features": [
                "Messaging review and positioning reset",
                "Action-focused growth priorities",
                "Monthly strategy check-in",
                "Email support between sessions"
              ],
              "featured": false,
              "ctaLabel": "Book a call",
              "ctaHref": "/contact"
            },
            {
              "name": "Growth Partner",
              "price": "From $1,500",
              "period": "per month",
              "description": "For teams ready to turn content, outreach, and sales into a coordinated lead engine.",
              "features": [
                "Clear offers and buyer messaging",
                "Campaign planning and content direction",
                "Lead-generation support",
                "Biweekly strategy and execution reviews"
              ],
              "featured": true,
              "ctaLabel": "Choose this package",
              "ctaHref": "/contact"
            },
            {
              "name": "Scale Support",
              "price": "From $3,000",
              "period": "per month",
              "description": "For businesses that want ongoing hands-on support to keep growth moving and conversions improving.",
              "features": [
                "Full-funnel sales and marketing strategy",
                "Messaging, outreach, and content",
                "Priority feedback and fast turnaround",
                "Ongoing optimization for better"
              ],
              "featured": false,
              "ctaLabel": "Talk to Joyce",
              "ctaHref": "/contact"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "compare-table",
        "props": {
          "eyebrow": "What's Included",
          "heading": "Compare your support options",
          "subheading": "See what’s in each plan at a glance, from strategy and messaging to hands-on execution and ongoing support.",
          "plans": [
            {
              "name": "Essentials",
              "featured": false
            },
            {
              "name": "Growth",
              "featured": true
            },
            {
              "name": "Partner",
              "featured": false
            }
          ],
          "items": [
            {
              "label": "Sales & marketing strategy",
              "values": [
                "Light planning",
                "Tailored growth strategy",
                "Full commercial roadmap"
              ]
            },
            {
              "label": "Messaging clarity",
              "values": [
                "Core message refresh",
                "Sharper positioning and offers",
                "Full messaging framework"
              ]
            },
            {
              "label": "Lead generation support",
              "values": [
                "Campaign direction only",
                "Active lead-gen support",
                "Lead-gen plus conversion optimization"
              ]
            },
            {
              "label": "Content planning",
              "values": [
                "Monthly topic ideas",
                "Content calendar and angles",
                "Content system with sales alignment"
              ]
            },
            {
              "label": "Sales enablement",
              "values": [
                "Basic support",
                "Better pitch and follow-up assets",
                "Messaging, nurture, and close support"
              ]
            },
            {
              "label": "Check-ins with Joyce",
              "values": [
                "Monthly",
                "Biweekly",
                "Weekly"
              ]
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "stats-inline",
        "props": {
          "heading": "Results That Move Revenue",
          "stats": [
            {
              "value": "3x",
              "label": "More qualified leads",
              "suffix": null,
              "prefix": null
            },
            {
              "value": "72",
              "label": "Hour turnaround on strategy",
              "suffix": "h",
              "prefix": null
            },
            {
              "value": "28",
              "label": "Average ROI lift",
              "suffix": "%",
              "prefix": null
            },
            {
              "value": "1:1",
              "label": "Direct support from Joyce",
              "suffix": null,
              "prefix": null
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-spotlight",
        "props": {
          "quote": "Joyce didn’t just tidy up our marketing — she sharpened our message and turned it into real enquiries. The fee paid for itself quickly.",
          "authorName": "Amina Patel",
          "authorRole": "Founder, B2B Services",
          "imageSrc": "/images/1mg56sg.jpg"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-grid",
        "props": {
          "heading": "Pricing Questions",
          "items": [
            {
              "question": "Do you offer custom quotes?",
              "answer": "Yes. Joyce quotes based on your goals, scope, and how much support you need. You get pricing that matches the work, not a generic package."
            },
            {
              "question": "What if the scope changes?",
              "answer": "If priorities shift, we review the new scope before moving forward. That keeps the work aligned, the budget clear, and no surprises on either side."
            },
            {
              "question": "How does payment work?",
              "answer": "Most projects are split into a deposit and milestone payments, or a simple monthly structure for ongoing work. The plan is agreed before any work starts."
            },
            {
              "question": "Do you offer one-time or ongoing support?",
              "answer": "Both. You can book a focused one-time project or keep Joyce on as ongoing strategic and marketing support when you need steady execution."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-consultation",
        "props": {
          "heading": "Discuss Your Budget",
          "subheading": "Tell Joyce what you’re aiming for and what you can invest. You’ll get a tailored recommendation that fits your goals, not a one-size-fits-all package.",
          "field1Label": "Your business goal",
          "field1Placeholder": "More leads, clearer messaging, better conversion",
          "field2Label": "Budget range",
          "field2Placeholder": "Example: $2k–$5k per month",
          "primaryLabel": "Request a tailored quote",
          "primaryHref": "/contact"
        }
      }
    ],
    "path": "pricing"
  },
  {
    "title": "Contact",
    "slug": "contact",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-centered",
        "props": {
          "eyebrow": "Contact Joyce Tech Smart",
          "heading": "Let’s turn interest into leads.",
          "subheading": "Need sharper messaging, better outreach, or a sales strategy that converts? Joyce gives you direct, practical support that moves the numbers.",
          "primaryLabel": "Contact Joyce",
          "primaryHref": "/contact",
          "align": "center"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "content-centered",
        "props": {
          "eyebrow": "Contact Details",
          "heading": "Let’s talk growth",
          "body": "Reach Joyce by email or phone for direct, practical support on sales and marketing that drives real leads. She typically responds within one business day, often sooner.",
          "align": "center"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "contact-split-form",
        "props": {
          "eyebrow": "Get in Touch",
          "heading": "Let’s Grow Your Pipeline",
          "subheading": "Share what you want to improve, and Joyce will come back with a practical next step. Prefer a call? Use the form to book one.",
          "email": "hello@joycetechsmart. com",
          "phone": "+1 (555) 014-7823",
          "address": "Remote support for businesses worldwide",
          "primaryLabel": "Send Your Message"
        }
      }
    ],
    "path": "contact"
  },
  {
    "title": "Privacy Policy",
    "slug": "privacy-policy",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.rich-text",
        "body": "<h1>Privacy Policy</h1><p><em>This is starter boilerplate, not legal advice — have a qualified professional review it before launch.</em></p><p>We respect your privacy. This policy describes what we collect and why.</p><h2>What we collect</h2><p>Information you provide directly (such as a contact form or newsletter signup) and basic usage analytics.</p><h2>How we use it</h2><p>To respond to enquiries, deliver requested services, and improve this site. We do not sell personal data.</p><h2>Cookies</h2><p>This site may use cookies for essential functionality and anonymous analytics.</p><h2>Your rights</h2><p>You may request access to, correction of, or deletion of your personal data at any time via the contact page.</p><p>Last updated: 2026.</p>"
      }
    ],
    "path": "privacy-policy"
  },
  {
    "title": "Terms of Service",
    "slug": "terms-of-service",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.rich-text",
        "body": "<h1>Terms of Service</h1><p><em>This is starter boilerplate, not legal advice — have a qualified professional review it before launch.</em></p><p>By using this website you agree to these terms.</p><h2>Use of this site</h2><p>Content is provided for general information. Do not misuse the site or attempt to disrupt its operation.</p><h2>Intellectual property</h2><p>All content on this site belongs to the site owner unless stated otherwise.</p><h2>Liability</h2><p>The site is provided \"as is\" without warranties; to the extent permitted by law, liability for damages arising from its use is excluded.</p><h2>Changes</h2><p>These terms may be updated from time to time; continued use constitutes acceptance.</p><p>Last updated: 2026.</p>"
      }
    ],
    "path": "terms-of-service"
  }
];

export const SITE_IDENTITY: SiteIdentityData = {
  "navVariant": "logo-left",
  "navLinks": [
    {
      "label": "Home",
      "url": "/home"
    },
    {
      "label": "Services",
      "url": "/services"
    },
    {
      "label": "Pricing",
      "url": "/pricing"
    },
    {
      "label": "Contact",
      "url": "/contact"
    }
  ],
  "navCtaButtons": [],
  "footerLinks": [
    {
      "label": "Home",
      "url": "/home"
    },
    {
      "label": "Services",
      "url": "/services"
    },
    {
      "label": "Pricing",
      "url": "/pricing"
    },
    {
      "label": "Contact",
      "url": "/contact"
    },
    {
      "label": "Privacy Policy",
      "url": "/privacy-policy"
    },
    {
      "label": "Terms of Service",
      "url": "/terms-of-service"
    }
  ],
  "footerText": "Built with Sattva",
  "footerVariant": "simple"
};

export interface SiteCredit { name: string; url: string }

export const SITE_CREDITS: SiteCredit[] = [{"name":"Matt Richmond","url":"https://unsplash.com/@mattrichmo?utm_source=sattva-ai-builder&utm_medium=referral"},{"name":"Headway","url":"https://unsplash.com/@headwayio?utm_source=sattva-ai-builder&utm_medium=referral"},{"name":"Musemind UX Agency","url":"https://unsplash.com/@musemindagency?utm_source=sattva-ai-builder&utm_medium=referral"},{"name":"Christian Agbede","url":"https://unsplash.com/@chriscreations__?utm_source=sattva-ai-builder&utm_medium=referral"},{"name":"Kevin Grieve","url":"https://unsplash.com/@grievek1610begur?utm_source=sattva-ai-builder&utm_medium=referral"}];
