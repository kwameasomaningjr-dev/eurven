# EURVEN Ghana — Website PRD & AI Build Prompt (Public-Facing Version)

---

# Part 1: Product Requirements Document (PRD)

**Project Name:** EURVEN Ghana — *Ghana Recycling Project & "Bottles 4 Cash"*  
**Document Version:** 1.1 (Public-Safe Edition)  
**Target Market:** Ghana (starting with Accra/Tema pilot across 10 locations)

## 1. Executive Summary & Objective
EURVEN is launching a pilot project in Ghana to collect and recover PET plastic bottles using 10 **Greeny GDO** eco-compactors. The website will serve as the public-facing digital hub for **EURVEN GHANA** and its flagship citizen incentive initiative, **"Bottles 4 Cash"**.

It must accomplish three goals:
1. **Educate citizens** on how to use the Greeny GDO machines to recycle PET bottles and earn instant rewards.
2. **Build institutional trust** with municipalities (like Ablekuma Central Municipal Assembly — AbCMA), corporate sponsors, and partners (Zero-Foot Print Ghana, Zoomlion).
3. **Provide public visibility** around the 10-machine rollout, locations, and environmental impact goals.

*(Note: Internal commercial terms, pilot equipment valuation, loan agreements, customs/import cost responsibilities, and internal operational cost tracking are strictly excluded from the public website.)*

## 2. Target Audience
* **Everyday Citizens & Consumers:** People in Accra and surrounding districts looking to locate a machine, understand accepted items, and earn rewards via *Bottles 4 Cash*.
* **Municipalities & District Assemblies:** Public sector leaders (e.g., AbCMA) interested in keeping streets and drains clear of plastic waste.
* **Corporate Sponsors & B2B Partners:** Retailers, FMCG brands, and waste management firms interested in sponsoring machines, hosting a Greeny GDO unit, or scaling the program nationwide.
* **Project Stakeholders:** Partners needing a clean public-facing reference of the recycling initiative.

## 3. Brand Identity & Design System
Extracted directly from the brand kit and AbCMA RVM wrap assets:
* **Primary Palette:**
  * Deep Forest Green: `#0F3D2E` (Primary brand / trust)
  * Dark Canopy Green: `#0A2B20` (Dark surfaces / footer / hero contrast)
  * Ghana Gold / Amber: `#D4A017` (Accents, value/rewards callouts, borders)
  * Eco Lime: `#A8D93A` (Highlights, active indicators, step badges)
  * Warm Ivory: `#F5F1E6` (Clean light backgrounds / contrast panels)
  * Ink Black: `#1B1B1B` (Body typography)
* **Secondary / Logo Accent Colors (used sparingly for the Ghana Recycling Project & Bottles 4 Cash badges):** Red, Yellow, Green, Black Star, and Blue/Cedi Coin Gold from the official logo assets.
* **Typography:**
  * Headings / Wordmark: `Montserrat Alternates` (700, 800)
  * Body & UI: `Montserrat` (400, 600, 700, 900)
* **Visual Tone:** Clean, high-contrast, modern civic-tech aesthetic with subtle African geometric/Kente-inspired stripe accents (referencing the machine wraps). Avoid cluttered gradients or overly generic corporate stock templates.

## 4. Site Map & Core Features

| Page / Section | Purpose & Key Elements |
| :--- | :--- |
| **1. Hero Section** | Headline ("Turn Plastic Into Value"), brief intro to the 10-unit Greeny GDO rollout & *Bottles 4 Cash*, dual CTAs ("Find a Machine" / "Partner With Us"), and a high-contrast visual of the wrapped Greeny GDO eco-compactor. |
| **2. Pilot Snapshot (KPI Strip)** | 10 Eco-Compactors, 3 Partner Networks (4 Districts, 3 Zero-Foot Print, 3 Zoomlion), Instant Rewards, Monthly Environmental Impact Reporting. |
| **3. How *Bottles 4 Cash* Works** | Clean 3-step visual flow: **1. Insert** (Empty PET bottles) → **2. Recycle** (Automated recognition & compaction) → **3. Earn** (Instant receipt/voucher & cash rewards). Plus accepted vs. non-accepted items guide. |
| **4. The Circular Model** | 5-step visual pipeline showing how waste becomes value: Citizen Deposit → Greeny GDO Compaction → Emptying → PET Collection → Valorization / Recycling. |
| **5. Machine Locator & Pilot Sites** | Filterable directory of the 10 pilot locations grouped by **Districts (4 units)** (featuring AbCMA — Lartebiokorshie, Accra), **Zero-Foot Print Ghana (3 units)**, and **Zoomlion (3 units)**, displaying unit ID, operating partner, and status. |
| **6. Partners & Ecosystem** | Dedicated cards highlighting the collaborative roles of **EURVEN (Italy)**, **EURVEN GHANA**, **Zero-Foot Print Ghana**, **Zoomlion**, and host assemblies like **Ablekuma Central Municipal Assembly (AbCMA)**. |
| **7. Public Rollout Milestones** | High-level visual timeline showing the project journey from launch preparation and site selection to installation and community recycling. |
| **8. Environmental Impact Tracking** | Public breakdown of community metrics tracked (PET bottles collected, weight of plastic diverted from drains/landfills, active recyclers, and location engagement). |
| **9. Partner / Host a Machine Form** | Inquiry form for municipalities, supermarkets/GDOs, universities, and corporate sponsors wanting to join the nationwide scale-up. |
| **10. Footer** | Logos (EURVEN Ghana, Ghana Recycling Project, Bottles 4 Cash), AbCMA pilot hotline/contact details (`0303 944 046`, `info@abcma.gov.gh`, Lartebiokorshie, Accra), and quick links. |

## 5. Non-Functional Requirements
* **Mobile-First & Lightweight:** Most Ghanaian citizens will access the site on smartphones via mobile data; images must be optimized (WebP/SVG) and layouts must load quickly.
* **Accessibility:** High contrast between `#F5F1E6`/`#FFFFFF` text and `#0F3D2E`/`#0A2B20` backgrounds.
* **Scalability:** Location cards and impact metrics should be structured in a clean JSON/data array so real-time counts and GPS coordinates can be plugged in easily once the 10 machines go live.

---

# Part 2: Copy-Paste Prompt to Build the Website

```text
Build a modern, mobile-first, high-contrast public website for **EURVEN GHANA** showcasing the **Ghana Recycling Project** and its flagship citizen rewards program, **"Bottles 4 Cash"**.

### 1. Context & Content
EURVEN Ghana is launching a 10-machine pilot project across Ghana using "Greeny GDO" eco-compactors in partnership with EURVEN (Italy), Zero-Foot Print Ghana, Zoomlion, and local districts including the Ablekuma Central Municipal Assembly (AbCMA). The website must be strictly public-facing: do NOT include any internal financial figures, commercial valuations, loan agreements, customs/tax responsibilities, or internal operational costs. Focus on citizen participation, environmental impact, and institutional partnership.

### 2. Visual Design & Brand System
- **Color Palette (Strictly follow these):**
  - Deep Forest Green: `#0F3D2E` (Primary)
  - Dark Canopy Green: `#0A2B20` (Hero, dark cards, footer)
  - Warm Ivory: `#F5F1E6` (Light section backgrounds)
  - Ghana Gold: `#D4A017` (Accents, borders, reward highlights)
  - Eco Lime: `#A8D93A` (Badges, step numbers, interactive accents)
  - Ink: `#1B1B1B` (Body text)
- **Typography:** Load Google Fonts `Montserrat Alternates` (700, 800) for headings/wordmarks and `Montserrat` (400, 600, 700, 900) for body copy and UI elements.
- **Aesthetic:** Clean, grounded civic-tech design with crisp borders and subtle geometric repeating-stripe accents (`#A8D93A` and `#D4A017`). Do NOT use Inter font, purple gradients, or excessive soft drop shadows.

### 3. Required Sections & Structure
1. **Sticky Navbar:** Brand logo/wordmark ("EURVEN GHANA"), navigation links (How It Works, Pilot Sites, Partners, Rollout, Impact), and a primary CTA button ("Partner With Us").
2. **Hero Section (`#0A2B20` background):**
   - Eyebrow: "GHANA RECYCLING PROJECT · PILOT PHASE"
   - Headline: "Turn Plastic Into Value."
   - Subheadline: "Launching 10 Greeny GDO eco-compactors across Ghana. Deposit empty PET bottles, keep our streets and drains clear, and earn instant rewards through Bottles 4 Cash."
   - Buttons: "Find a Pilot Site" (solid `#A8D93A`, dark text) and "Host a Machine" (outlined `#F5F1E6`).
   - Right visual: A sleek interactive UI mockup/card representing a Greeny GDO "Bottles 4 Cash" machine showing the 3 steps (Insert → Recycle → Earn) and an active rollout badge.
3. **Key Pilot Snapshot Strip (`#0F3D2E`):**
   - 10 Greeny GDO Eco-Compactors
   - 3 Partner Networks (4 Districts, 3 Zero-Foot Print, 3 Zoomlion)
   - Instant Reward Vouchers
   - Monthly Environmental Impact Tracking
4. **How "Bottles 4 Cash" Works (`#F5F1E6` background):**
   - 3 clean cards with `#A8D93A` circular step badges:
     - **01. Insert:** Deposit empty PET plastic bottles into any Greeny GDO unit.
     - **02. Recycle:** Automated optical recognition verifies and compacts each bottle.
     - **03. Earn:** Receive a printed receipt/voucher for instant cash rewards or partner incentives.
   - Add a compact "5-Step Circular Flow" strip below: Citizen Deposit → Greeny GDO Compaction → Emptying → PET Collection → Valorization / Recycling.
5. **Pilot Locations Directory (Interactive Filter):**
   - Filter tabs: `All (10)`, `Districts (4)`, `Zero-Foot Print (3)`, `Zoomlion (3)`.
   - Display 10 clean structured cards using placeholder addresses where TBD. Feature **Ablekuma Central Municipal Assembly (AbCMA)** — Lartebiokorshie, Accra as the flagship District site.
   - Each card shows: Unit ID (e.g., EG-001 to EG-010), Partner Category, Location Name, and Status badge ("Active Pilot" or "Coming Soon").
6. **Partners & Ecosystem Section:**
   - 4 structured cards highlighting the high-level roles (no financial/legal terms):
     - **EURVEN (Italy):** Eco-compactor technology, software configuration, and technical support.
     - **EURVEN GHANA:** Local coordination, installation oversight, partner relations, and community impact monitoring.
     - **Zero-Foot Print Ghana:** Collection operations, machine emptying, PET transport, and recycling valorization.
     - **Zoomlion:** Hosting and local management across 3 designated sites across the network.
7. **Public Rollout Roadmap:**
   - Clean high-level timeline covering:
     - Site Selection & Local Partnerships
     - Eco-Compactor Preparation & Customization
     - Delivery & Deployment Across Accra/Tema
     - Installation, Commissioning & Community Launch
8. **Environmental Impact Grid:**
   - Show the public-facing community metrics tracked (PET bottles deposited, kg of plastic recovered, active community recyclers, and participation across districts).
9. **Partner / Host a Machine CTA & Form:**
   - Interactive form (Organization Name, Contact Person, Email/Phone, Organization Type [District Assembly / Corporate Sponsor / Retail Location / Waste Partner], Message) with client-side submission confirmation state.
10. **Footer (`#0A2B20`):**
    - Brand info, AbCMA Recycle Point contact reference (`Lartebiokorshie, Accra · 0303 944 046 · info@abcma.gov.gh`), section links, and copyright for EURVEN Ghana.

### 4. Technical Requirements
- Single-page responsive app using **React + Tailwind CSS** and `lucide-react` icons.
- Store all 10 pilot locations, rollout phases, and partner cards in clean TypeScript/JS data arrays so they are easy to update later.
- Ensure smooth scrolling, accessible contrast ratios, and mobile-first spacing.
```