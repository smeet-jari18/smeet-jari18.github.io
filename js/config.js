/* =========================================================
   SITE CONFIG: edit your links here (one place for everything)
   ---------------------------------------------------------
   Any link left as "" (empty) shows a small "coming soon"
   message instead of opening a broken page.
   ========================================================= */
window.SITE_CONFIG = {
  // Your email (used by the Email planet, the "Prefer direct email?" link and the form fallback)
  email: "jariwalasmeet8@gmail.com",

  // WhatsApp number WITH country code, digits only. Example: "919876543210"
  whatsapp: "916359784583",
  whatsappMessage: "Hi Smeet! I saw your portfolio and would love to connect.",

  // Full profile URLs
  linkedin: "https://www.linkedin.com/in/smeet-jariwala-98b0043a5",   // e.g. "https://www.linkedin.com/in/smeet-jariwala"
  github: "https://github.com/smeet-jari18",
  instagram: "https://www.instagram.com/smeet_jari18/",  // e.g. "https://www.instagram.com/smeet.jariwala"

  // Put your CV PDF inside assets/cv/ and write its path here.
  // Example: "assets/cv/Smeet-Jariwala-CV.pdf"
  cv: "assets/cv/Smeet_Jariwala_Resume_Final.pdf",

  // Project links (live demo / GitHub repo / case study)
  projects: {
    brandguard: "https://brandguard-vercel-code-nova.vercel.app/",
    lifemitra: "https://github.com/smeet-jari18/HackCult",
    crickethub: "https://github.com/smeet-jari18/Cricket_Hub",
    expense: "https://github.com/smeet-jari18/Daily-Expense-Tracker",
    bloodbridge: "https://github.com/smeet-jari18/Blood-Bridge"
  },

  // CONTACT FORM
  // To receive messages directly in your inbox, create a free form at https://formspree.io,
  // then paste its endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
  // If left empty, the form opens the visitor's email app with the message pre-filled.
  formEndpoint: "https://formspree.io/f/mwlbavpv",

  // CONNECT PARTICLES (little particles moving with the planets in the solar system)
  //   "loop"  = switches A → B → C → A … by itself (default)
  //   "dust"  = A: tiny moons circling each planet
  //   "trail" = B: comet tail behind each planet
  //   "spark" = C: sparkles floating out of each planet
  //   "off"   = no particles
  // Tip: open the site with ?particles=choose at the end of the link to try all styles live.
  particles: "loop",
  particlesLoopSeconds: 15,   // loop only: seconds per style (counts orbit movement, waits while the planets are paused)

  // SKILLS MOTION (how the skill pills move)
  //   "wave"   = A: pills pop in one after another when you scroll to them (default)
  //   "float"  = B: pop in, then every pill bobs gently
  //   "magnet" = C: pop in, then on a computer the pills lean towards the mouse
  //   "off"    = no motion
  // Every style: hovering a pill shows the logo in its real brand colour.
  // Tip: open the site with ?skills=choose at the end of the link to try all styles live.
  skillsMotion: "wave",

  // MOMENTS (photo strip after Certificates, always sliding right → left)
  // Put your photos in assets/moments/ (jpg or webp, about 700px wide is plenty) and add one block each.
  //   photo   : small photo shown in the strip
  //   full    : optional bigger copy shown when the photo is clicked (falls back to photo)
  //   caption : short handwritten line under the photo (2–4 words)
  //   place   : small label, e.g. "HackCult '26 · IIT GN"
  //   story   : one sentence shown when someone hovers the photo (and in the big view)
  //   wide    : true for landscape photos (4:3 card), "pano" for very wide group photos (16:9 card)
  // Tip: mix events so two photos from the same event don't sit next to each other.
  // Leave the list empty [] to hide the whole strip.
  momentsSpeed: 52,   // pixels per second (40 = slower, 70 = faster)
  moments: [
    { photo: "assets/moments/school-life-last.jpg", full: "assets/moments/school-life-last.jpg",
      caption: "Last school photo", place: "Gnan Sarita School", wide: true,
      story: "The last photo of my school life — standing with my classmates in front of our school." },
    { photo: "assets/moments/hackcult-team.jpg", full: "assets/moments/hackcult-team-full.jpg",
      caption: "We won!", place: "HackCult '26 · IIT GN", wide: true,
      story: "Our four-member team at IIT Gandhinagar, 1st Runner-up at HackCult '26 with LiFE Mitra Gujarat." },
    { photo: "assets/moments/crictracker-founders.jpg", full: "assets/moments/crictracker-founders-full.jpg",
      caption: "Crictracker crew", place: "SSIP Grant · PPSU",
      story: "The Crictracker team at PPSU. Our idea earned a ₹20,000 SSIP startup grant from P P Savani University." },
    { photo: "assets/moments/indux-finalist.jpg", full: "assets/moments/indux-finalist-full.jpg",
      caption: "Finalists!", place: "INDUX 5.0 · Gwalior", wide: true,
      story: "On stage as finalists at INDUX 5.0, the 24-hour on-site hackathon at Vikrant University, Gwalior." },
    { photo: "assets/moments/kalakunj.jpg", full: "assets/moments/kalakunj-full.jpg",
      caption: "Main character mode", place: "Kalakunj",
      story: "Taking a break from code, posing at the Myntra disco wall at Kalakunj." },
    { photo: "assets/moments/hackcult-all-teams.jpg", full: "assets/moments/hackcult-all-teams-full.jpg",
      caption: "All the builders", place: "HackCult '26 · IIT GN", wide: true,
      story: "Every HackCult '26 team together at the Harsha Patel Learning Theatre, IIT Gandhinagar." },
    { photo: "assets/moments/volunteer-certificate.jpg", full: "assets/moments/volunteer-certificate-full.jpg",
      caption: "Proud volunteer", place: "Startup Comp · PPSU",
      story: "Receiving my volunteer certificate at the Inter Institute Startup Competition (SSIP · IIC · EBC)." },
    { photo: "assets/moments/vicharotsav-2026.jpg", full: "assets/moments/vicharotsav-2026-full.jpg",
      caption: "Ideas → enterprises", place: "Vicharotsav 2026 · PPSU", wide: "pano",
      story: "With the team and faculty at Vicharotsav 2026, \"Transforming Ideas into Enterprises\", hosted by PPSU IEC and EBC." },
    { photo: "assets/moments/hackcult-pitch.jpg", full: "assets/moments/hackcult-pitch-full.jpg",
      caption: "Pitch time", place: "HackCult '26 · IIT GN",
      story: "Presenting LiFE Mitra Gujarat at HackCult '26, IIT Gandhinagar." },
    { photo: "assets/moments/tech-globe-fest.jpg", full: "assets/moments/tech-globe-fest-full.jpg",
      caption: "EBC squad", place: "Tech Globe Fest · PPSU", wide: true,
      story: "With friends from the Entrepreneurs Business Club (EBC) at Tech Globe Fest." },
    { photo: "assets/moments/indux-team.jpg", full: "assets/moments/indux-team-full.jpg",
      caption: "Team ready", place: "INDUX 5.0 · Gwalior",
      story: "Our team at the INDUX 5.0 Hackathon: Innovate for Industry, Build for Bharat." },
    { photo: "assets/moments/iit-gandhinagar.jpg", full: "assets/moments/iit-gandhinagar-full.jpg",
      caption: "Hello, IIT GN", place: "IIT Gandhinagar", wide: true,
      story: "At the Indian Institute of Technology Gandhinagar, home of HackCult '26." },
    { photo: "assets/moments/startup-volunteers.jpg", full: "assets/moments/startup-volunteers-full.jpg",
      caption: "Volunteer team", place: "Startup Comp · PPSU", wide: true,
      story: "The volunteer team with our certificates after the Inter Institute Startup Competition at PPSU." },
    { photo: "assets/moments/indux-all-teams.jpg", full: "assets/moments/indux-all-teams-full.jpg",
      caption: "Certificates in hand", place: "INDUX 5.0 · Gwalior", wide: "pano",
      story: "Certificates in hand with the seniors after INDUX 5.0 at Vikrant University, Gwalior." }
  ],

  // CERTIFICATES
  // Add one { ... } block per certificate. Rows, filters, count and viewer build themselves.
  // Layout: zigzag rows (certificate on one side, details on the other, switching every row).
  //   title       : certificate name. The LAST word is shown in orange italics automatically.
  //   issuer      : who gave it (its initials are used as the round logo, e.g. CodeAlpha → CA)
  //   mark        : optional letters for the round logo, e.g. "AWS" (default: issuer initials)
  //   date        : e.g. "Nov 2026" or "2025"
  //   category    : any word you like, e.g. "Hackathons", "Learning". Filter buttons are made from these.
  //   badge       : optional highlight pill, e.g. "2nd Place", "Winner". A badge with "Letter" in it
  //                 shows as an outline pill and the button says "View letter".
  //   description : ONE simple sentence: what it was and what you did.
  //   built       : optional "What I built" box: project name + one line + tech.
  //   builtLabel  : optional heading for that box (default "What I built"), e.g. "What I did".
  //   facts       : 2–4 quick facts as ["Label", "Value"] pairs, e.g. ["Format", "24-hour, on campus"].
  //   id          : credential / student ID (optional, "" to hide)
  //   file        : image (.jpg / .png / .webp) or PDF inside assets/certificates/, e.g.
  //                 "assets/certificates/codealpha-python.jpg". Leave "" if you don't have it yet.
  //   verify      : optional verification link (adds a "Verify ↗" link next to the button)
  //   featured    : true = adds the round seal to that certificate (use it for your best one)
  //   idLabel     : optional label for the id line (default "Credential ID"), e.g. "Student ID"
  //   docs        : optional extra documents (LOR, offer letter …), each gets its own small link:
  //                 [{ label: "Letter of Recommendation", button: "View LOR", file: "assets/certificates/....jpg" }]
  //   links       : optional project links shown under "What I built", e.g. GitHub or a live demo:
  //                 [{ label: "Code", url: "https://github.com/..." }, { label: "Live app", url: "https://...", kind: "live" }]
  // Order = display order, sorted for recruiters: wins & national ranks → internship → other hackathons
  //   → tech learning → programmes → volunteering. The first 4 are what most visitors see.
  // Leave the list empty [] to hide the whole section.
  certificatesShown: 4,   // how many rows show before the "Show more" button

  certificates: [
    {
      title: "HackCult 2026 Hackathon",
      badge: "2nd Place",
      issuer: "Blithchron, IIT Gandhinagar",
      mark: "IIT",
      date: "2026",
      category: "Hackathons",
      description: "Won 2nd place at HackCult 2026, a hackathon hosted by Blithchron at IIT Gandhinagar.",
      built: "LiFE Mitra Gujarat: a citizen app that encourages sustainable everyday habits under Mission LiFE · Flutter, Supabase",
      facts: [["Result", "2nd Place"], ["Venue", "IIT Gandhinagar, Gujarat"], ["Year", "2026"]],
      id: "",
      file: "assets/certificates/hackcult-2026-2nd-place.jpg",
      featured: true
    },
    {
      title: "CodeNova India 2026",
      badge: "National Finalist",
      issuer: "We Code Coders",
      mark: "WC",
      date: "Nov 2026",
      category: "Hackathons",
      description: "Ranked 17th among the top 50 national finalist teams at CodeNova India 2026, selected from 1,060 teams.",
      built: "BrandGuard: an evidence-first review app that checks marketing copy and campaign files against brand policies before approval · Flutter, FastAPI, Supabase",
      links: [
        { label: "Code", url: "https://github.com/smeet-jari18/brandguard-vercel-CodeNova" },
        { label: "Live app", url: "https://brandguard-vercel-code-nova.vercel.app/", kind: "live" }
      ],
      facts: [["Rank", "17th of 50 finalists"], ["Selected from", "1,060 teams"], ["Team", "Code Sprinters"], ["Dates", "11 – 21 Nov 2026 · Online"]],
      id: "CNI-Y86H9P",
      file: "assets/certificates/codenova-india-2026-finalist.jpg",
      verify: "https://wecodecoders.in/verify/CNI-Y86H9P"
    },
    {
      title: "Python Programming Internship",
      badge: "Completed + LOR",
      issuer: "CodeAlpha",
      mark: "CA",
      date: "Nov 2026",
      category: "Internship",
      description: "Completed CodeAlpha's one-month virtual internship in Python and earned a Letter of Recommendation.",
      built: "3 Python projects: a rule-based chatbot, a Hangman word game and a stock portfolio tracker that saves a report file",
      links: [
        { label: "Chatbot", url: "https://github.com/smeet-jari18/CodeAlpha_BasicChatbot" },
        { label: "Hangman", url: "https://github.com/smeet-jari18/CodeAlpha_HangmanGame" },
        { label: "Stock tracker", url: "https://github.com/smeet-jari18/CodeAlpha_StockPortfolioTracker" }
      ],
      facts: [["Role", "Python Programming Intern"], ["Duration", "1 – 30 Nov 2026"], ["LOR says", "Excellent analytical skills, quick learner, strong team player"]],
      id: "CA/DF1/335812",
      idLabel: "Student ID",
      file: "assets/certificates/codealpha-python-internship.jpg",
      docs: [
        { label: "Letter of Recommendation", button: "View LOR", file: "assets/certificates/codealpha-python-lor.jpg" },
        { label: "Internship Offer Letter", button: "View Offer Letter", file: "assets/certificates/codealpha-python-offer-letter.jpg" }
      ]
    },
    {
      title: "INDUX 5.0 National Hackathon",
      issuer: "Vikrant University, Gwalior",
      mark: "VU",
      date: "Oct 2025",
      category: "Hackathons",
      description: "Reached Stage 3 of INDUX 5.0, a 24-hour national hackathon on Industry 5.0 and smart manufacturing.",
      builtLabel: "My role",
      built: "Team member with senior teammates, contributing through all three stages up to the finals",
      facts: [["Round", "Stage 3"], ["Format", "24-hour, on campus"], ["Theme", "Industry 5.0 & Smart Manufacturing"], ["Dates", "28 – 29 Oct 2025"]],
      id: "",
      file: "assets/certificates/indux-5-hackathon-2025.jpg"
    },
    {
      title: "Hackdays Delhi",
      issuer: "Commudle",
      mark: "C",
      date: "Jun 2026",
      category: "Hackathons",
      description: "Took part in Hackdays Delhi, a 12-hour in-person hackathon organised by Commudle.",
      builtLabel: "My role",
      built: "Team member with senior teammates, building the project together in 12 hours",
      facts: [["Format", "12-hour, in person"], ["Venue", "Masters' Union, Gurugram"], ["Date", "13 Jun 2026"]],
      id: "CERT-191DCD51-AE81-4F8F",
      file: "assets/certificates/hackdays-delhi-2026.jpg",
      verify: "https://www.creadefy.com/verify/CERT-191DCD51-AE81-4F8F"
    },
    {
      title: "SIH 2026 Internal Hackathon",
      issuer: "IEC, P P Savani University",
      mark: "SIH",
      date: "Aug 2026",
      category: "Hackathons",
      description: "Took part with Team StrawHats in PPSU's internal hackathon, the selection round for Smart India Hackathon 2026.",
      built: "Blood Bridge: a blood-donation web portal for hospitals, donors and admins, with emergency requests, blood inventory and donation scheduling · HTML, CSS, JavaScript",
      links: [{ label: "Code", url: "https://github.com/smeet-jari18/Blood-Bridge" }],
      facts: [["Team", "StrawHats"], ["Round", "SIH 2026 internal selection"], ["Date", "25 Aug 2026"]],
      id: "PPSU/SIH-PC/2026/359",
      file: "assets/certificates/sih-2026-internal-hackathon.jpg"
    },
    {
      title: "AWS Cloud Club Kickoff",
      issuer: "AWS Cloud Clubs",
      mark: "AWS",
      date: "Feb 2026",
      category: "Learning",
      description: "Attended the kickoff session of the AWS Cloud Club, a student community for learning cloud computing.",
      facts: [["Type", "Kickoff session"], ["Focus", "Cloud computing (AWS)"], ["Date", "12 Feb 2026"]],
      id: "075c08fa-b1c9-498f-9e1f-f35bb9295052",
      file: "assets/certificates/aws-cloud-club-kickoff.jpg"
    },
    {
      title: "Vicharotsav 2026: Ideas into Enterprises",
      issuer: "IEC, P P Savani University",
      mark: "IEC",
      date: "May 2026",
      category: "Learning",
      description: "Took part in Vicharotsav 2026, a five-day programme on innovation, startups and IPR strategy at P P Savani University.",
      builtLabel: "What I did",
      built: "Joined the learning sessions, innovation activities and startup discussions across the programme",
      facts: [["Dates", "4 – 8 May 2026"], ["Focus", "Innovation, startups & IPR"], ["With", "AIU & AADC"]],
      id: "",
      file: "assets/certificates/vicharotsav-2026.jpg"
    },
    {
      title: "Ignite India Programme",
      issuer: "Wadhwani Foundation",
      mark: "WF",
      date: "Feb 2026",
      category: "Learning",
      description: "Completed Wadhwani Foundation's 42-hour Ignite India programme on entrepreneurship.",
      facts: [["Length", "42 hours"], ["Skills", "Ideation, business modelling, financial planning"], ["Completed", "11 Feb 2026"]],
      id: "",
      file: "assets/certificates/wadhwani-ignite-india.jpg"
    },
    {
      title: "Let's Talk IP: IPR Awareness",
      issuer: "IP Office India & GUJCOST",
      mark: "IP",
      date: "Mar 2026",
      category: "Learning",
      description: "Attended an intellectual property awareness programme under the Government of India's National IP Awareness Mission.",
      facts: [["Mission", "NIPAM, Govt. of India"], ["Venue", "Sharda School of Pharmacy, Gandhinagar"], ["Date", "8 Mar 2026"]],
      id: "",
      file: "assets/certificates/nipam-lets-talk-ip-2026.jpg"
    },
    {
      title: "TechSprint Hackathon Volunteer",
      issuer: "Tech Globe Fest 2.0, PPSU",
      mark: "TG",
      date: "Jan 2026",
      category: "Volunteering",
      description: "Volunteered at TechSprint, the 36-hour hackathon of Tech Globe Fest 2.0 at P P Savani University.",
      facts: [["Role", "Volunteer"], ["Format", "36-hour hackathon"], ["Dates", "9 – 10 Jan 2026"]],
      id: "",
      file: "assets/certificates/techsprint-volunteer-2026.jpg"
    },
    {
      title: "Alumni Reunion Appreciation",
      issuer: "PPSU Alumni Association",
      mark: "PP",
      date: "2026",
      category: "Volunteering",
      description: "Recognised by the PPSU Alumni Association for helping coordinate the Alumni Reunion 2026.",
      facts: [["Role", "Coordination team"], ["Event", "Alumni Reunion 2026"], ["Type", "Appreciation"]],
      id: "",
      file: "assets/certificates/ppsu-alumni-appreciation.jpg"
    }
    // To add one more, copy a block above, put a comma after the previous "}", and edit it.
  ]
};
