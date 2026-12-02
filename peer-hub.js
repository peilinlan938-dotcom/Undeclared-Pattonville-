/* =====================================================================
   PEER HUB SETTINGS AND EXAMPLES  (edit this file only)
   ---------------------------------------------------------------------
   formLink   : your Google Form (both buttons and "Tell us" open it)
   sheetCsv   : the published CSV link of your "Posts" tab.
                Leave it "" until you publish it. While it is "",
                the page shows only the examples below.
   showExamples: true shows the examples, false hides them.
                Turn it to false once real posts are up.

   Two lists below:
   posts    : your own clouds and balloons. Copy one { ... }, block, paste it
              inside the [ ], and change the words. They show without any tag.
   examples : the sample ones that show the tag "Example".
   kind is "idea" (cloud) or "help" (balloon).
   label can be "", "Full", or "Completed".
   You can also just type a new row in the Google Sheet and put Yes in Approved.
   ===================================================================== */

window.PEER_HUB = {
  formLink: "https://docs.google.com/forms/d/e/1FAIpQLSeyOFZVUQK3Ga-VFVnnoooxzdY6WobkJlcRHMuRhLVWmWdstQ/viewform?usp=header",
  sheetCsv: "",
  showExamples: true,

  posts: [
  ],

  examples: [
    {
      kind: "idea",
      title: "Short film",
      category: "Film, Photo, and Podcasts",
      name: "Maya",
      grade: "Junior",
      availability: "Weekends",
      contact: "Student email shows here",
      description: "We have the story and the script. We need one person to film and one to edit.",
      label: ""
    },
    {
      kind: "idea",
      title: "AP U.S. History study group",
      category: "Test Prep and Study Groups",
      name: "Daniel",
      grade: "Junior",
      availability: "Tuesday, Thursday",
      contact: "Student email shows here",
      description: "We meet twice each week to share notes, talk through hard topics, and quiz each other. When people expect you, it is much harder to put studying off.",
      label: ""
    },
    {
      kind: "idea",
      title: "Winter food drive",
      category: "Service and Community",
      name: "Grace",
      grade: "Senior",
      availability: "Weekdays after school",
      contact: "Student email shows here",
      description: "We want to plan winter drives before winter break. We need people to talk with local business owners, sort donations, and deliver them.",
      label: ""
    },
    {
      kind: "help",
      title: "I can edit video",
      category: "Film, Photo, and Podcasts",
      name: "Leo",
      grade: "Sophomore",
      availability: "Weekends",
      contact: "Student email shows here",
      description: "I have two years of editing experience. Happy to help with any short project.",
      label: ""
    },
    {
      kind: "help",
      title: "I can read your college essay",
      category: "College Applications",
      name: "Ava",
      grade: "Senior",
      availability: "Any evening",
      contact: "Student email shows here",
      description: "I can read drafts and give notes on clarity and structure.",
      label: ""
    },
    {
      kind: "help",
      title: "I can build simple websites",
      category: "Coding, Games, and Tech",
      name: "Jay",
      grade: "Junior",
      availability: "Wednesday, Friday",
      contact: "Student email shows here",
      description: "I can help your club or project build its own website.",
      label: ""
    }
  ]
};
