setUp

---

Create a complete Vite + React + TypeScript + Tailwind CSS project setup with the following:

**REQUIREMENTS:**

1. Create package.json with these dependencies:

   - React, React DOM
   - TypeScript, @types/react, @types/react-dom
   - Tailwind CSS, PostCSS, Autoprefixer
   - Vite and @vitejs/plugin-react

2. Create these configuration files:

   - vite.config.ts with React plugin
   - tailwind.config.js with extended theme
   - tsconfig.json with strict TypeScript
   - postcss.config.js

3. Create initial project structure:

src/
├── components/
│ ├── Navbar.tsx
│ ├── HeroSection.tsx
│ ├── ServicesSection.tsx
│ ├── ContactForm.tsx
│ └── Footer.tsx
├── App.tsx
├── main.tsx
├── index.css
└── vite-env.d.ts

4. In index.css, add Tailwind directives:

   - @tailwind base;
   - @tailwind components;
   - @tailwind utilities;

5. In App.tsx, import and render all components in order.

**OUTPUT:** Provide complete code for all these files.

Create a responsive navigation bar component for a React application using TypeScript and Tailwind CSS.

**COMPONENT SPECIFICATIONS:**

1. **File:** Create `Navbar.tsx` as a functional React component with TypeScript.

2. **Navigation Items:**

“Generate a fully responsive navigation bar using Ract + TailwindCSS.
Follow the instructions strictly:

🎯 REQUIREMENTS

Brand name on the left

Navigation links (Home, About, Services, Contact)

Mobile menu using hamburger icon

Mobile dropdown must animate

Desktop → links inline

Mobile → links stacked

Use <nav> tag

Use semantic <ul> lists

No lorem ipsum

Clean spacing: px-6 py-4, gap-8

Sticky top navigation with a subtle shadow

Reusable and clean code structure

📁 FOLDER STRUCTURE
src/components/Navbar.html

🎨 DESIGN RULES

Bold brand name

Links with hover underline

Hamburger icon should be from Heroicons

Return ONLY the code.”

```

```

2️⃣ SECTION PROMPT — HERO SECTION

Copy–Paste:

“Generate a modern, responsive Hero section using React + TailwindCSS.

🎯 REQUIREMENTS

Large headline

Meaningful subtext

One or two CTA buttons

Right-side image/illustration

Mobile: image on top

Desktop: split layout (2 columns)

Use <header> section

Buttons must have primary + secondary variants

Use free image from Unsplash (provide URL)

Smooth spacing, center alignment on mobile

📁 FOLDER STRUCTURE
src/components/Hero.html

🎨 DESIGN RULES

Headline: text-5xl font-bold

Subtext: text-lg text-gray-600

Buttons: rounded, hover effects

Layout must remain perfect on all screen sizes

Return ONLY the code.”

3️⃣ SECTION PROMPT — SERVICES / FEATURES SECTION

Copy–Paste:

“Generate a clean and modern Services / Features section using React + TailwindCSS.

🎯 REQUIREMENTS

Section title + subheading

3–6 service cards

Each card must include:

Icon (Heroicons / Feather Icons)

Title

Short descriptive text

Grid layout:

Mobile → single column

Tablet → 2 columns

Desktop → 3 columns

Use <section> semantic tag

Cards must have:

White background

Rounded borders

Shadow

Hover lift effect

Spacing must be clean (p-6, gap-10)

📁 FOLDER STRUCTURE
src/components/Services.html

🎨 DESIGN RULES

Headline centered

Icons should be clean + minimal

Each card must look premium

Return ONLY the code.”

4️⃣ SECTION PROMPT — CONTACT / LEAD FORM

Copy–Paste:

“Create a responsive Contact Form section using React + TailwindCSS.

🎯 REQUIREMENTS

Section heading + description

Form fields:

Full Name

Email

Phone

Message textarea

Must include labels above each field

Use grid layout for inputs

Mobile → single column

Desktop → 2 columns

Submit button with full width on mobile

Add basic HTML validation attributes

Use <form> tag

Use proper accessibility (aria-label, for, etc.)

📁 FOLDER STRUCTURE
src/components/Contact.html

🎨 DESIGN RULES

Inputs must have:

Rounded borders

Light shadow

Focus outline

Layout spacing: max-w-3xl mx-auto py-16 px-6

Return ONLY the code.”

5️⃣ SECTION PROMPT — FOOTER

Copy–Paste:

“Generate a professional website footer using HTML + TailwindCSS.

🎯 REQUIREMENTS

3–4 columns (Links, About, Social Icons, Contact Info)

Copyright section at bottom

Use <footer> semantic tag

Mobile → stacked layout

Desktop → 3–4 column grid

Social icons must use Heroicons or Feather Icons

Clean spacing: py-12 px-6

Dark background with light text

📁 FOLDER STRUCTURE
src/components/Footer.html

🎨 DESIGN RULES

Links must have hover underline

Icons must be neatly spaced

Use text-sm text-gray-300 for descriptions

Return ONLY the code.”
