// ============================================================
// data.js — STUDENT PORTFOLIO CONTENT
// ============================================================
// HOW TO USE THIS FILE:
// Replace every [placeholder] with your own information.
// This is the ONLY file you need to edit.
// Save the file, then refresh index.html in your browser.
// ============================================================


// ============================================================
// EDIT HERE: Student personal information
// ============================================================
const studentInfo = {
  name: "[Lam Kwang Kit Royden]",
  school: "[West Spring Secondary School]",
  tagline: "Take Flight Through Discipline, Leadership and Passion.",
  careerAspiration: "[Pilot]",
  personalStory: "[My name is Royden Lam, a passionate aviator studying in West Spring Secondary School. From overcoming challenges in Badminton to achieving my First Solo, my journey has been defined not by natural talent, but my discipline and resilience built through adversity. I strive to continue pursuing my passion to become a Pilot with the same mindset that carried me through the every challenge and take every opportunity with dedication to move closer to the skies. ]",
  profileImage: "images/Photos/Aviation related/20260622_093824.jpg",
  skills: [
    "Leadership",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Community Service",
    "Aviation Interest",
    "Badminton",
    "Event Planning",
    "Reflection",
    "Growth Mindset"
  ]
};


// ============================================================
// EDIT HERE: Add strongest achievements
// These appear as featured highlight tiles near the top.
// Pick your 3–4 most impressive achievements.
// ============================================================
const strongestAchievements = [
  {
    title: "Eagles Award",
    subtitle: "Highest Leadership Achievement",
    icon: "📜",
    highlight: "[true leadership is measured by the impact I have on others.]"
  },
  {
    title: "Recreational Pilot Certificate",
    subtitle: "Aviation Achievement",
    icon: "✈️",
    highlight: "[Earning the Recreational Pilot Certificate let me realised that the sky is not a limit, but a destination earned through discipline and hardwork]"
  },
  {
    title: "First Solo Certificate",
    subtitle: "Aviation Milestone",
    icon: "🛫",
    highlight: "[Earning the First Solo Certificate let me realised that every hour of preparation and every failed attempts was rewarding.]"
  },
  {
    title: "West Spring Badminton National School Games Achievements",
    subtitle: "Sporting Achievement",
    icon: "🏸",
    highlight: "[Practise isn't the most important thing to win, but instead the attitude to perservere.]"
  }, {
    title: "Create Your Own Newspaper Competition 2025",
    subtitle: "Language Achievements",
    icon: "📰",
    highlight: "[Opportunities that challenge us most are often the ones that define us as a person]"
  }
];


// ============================================================
// EDIT HERE: Add achievements
// EDIT HERE: Add achievement photos (imagePath)
// EDIT HERE: Add certificate file paths (certificatePath)
// ============================================================
const achievements = [
  {
    title: "Eagles Award",
    category: "Youth Award",
    date: "[18 April 2026]",
    organisation: "[Ministry Of Education]",
    description: "[I learnt the importance of leadership, responsibility, and service through receiving the EAGLES Award, particularly in my role as Vice President. In this position, I was actively involved in planning and organising major school events and these experiences allowed me to develop stronger leadership and organisational skills. Through working with a group of leaders, I also improved my communication and teamwork skills. Through these opportunities, I became more confident in taking initiative and leading others, while also learning to adapt and handle challenges under pressure.]",
    imagePath:"images/Photos/Events- activities/Screenshot_20260624_001021_Gallery.jpg",
    certificatePath: "images/Certificates/Edusave award - Eagles 2025.pdf"
  },
  {
    title: "Recreational Pilot Certificate",
    category: "Aviation",
    date: "[5 December 2025]",
    organisation: "[Recreational Pilots Academy]",
    description: "[I learnt advanced aviation knowledge and developed strong practical flying skills through my pursuit of the Recreational Pilot Certificate. This course involved both ground school and flight training, where I gained a deeper understanding of flight theory, meteorology, and aviation safety, which are mostly not taught in school curriculum. Through this experience, I became more disciplined and responsible, as I learnt that flying requires careful planning, focus, and strict adherence to procedures, in order to achieve a safe flight.]",
    imagePath:"images/Photos/Aviation related/20251206_131146_converted.jpeg",
    certificatePath: "images/Certificates/RPA Certificate.pdf"
  },
  {
    title: "First Solo Certificate",
    category: "Aviation",
    date: "[29 November 2025]",
    organisation: "[Recreational Pilots Academy]",
    description: "[I learnt how to remain calm and apply my training independently when I was on my first solo, which required me to take full control of the aircraft without an instructor, which strengthened my confidence, decision-making skills, and situational awareness. It taught me the importance of trusting my abilities and staying composed under pressure, as every action directly impacts safety.]",
    imagePath:"images/Photos/Aviation related/Screenshot_20260608_175114_Photos.jpg",
    certificatePath: "images/Certificates/RPA - First Solo Flight.pdf"
  },
  {
    title: "Drone Assembling and Flying Certificate",
    category: "Aviation / Technology",
    date: "[31 January 2026]",
    organisation: "[Drone Flying Academy]",
    description: "[I learnt practical drone operation skills and safety procedures through my Drone Flying Training. This training allowed me to understand how to control drones accurately while being aware of environmental factors and regulations.It helped me develop a better sense of responsibility and hand-eye coordination as operating a drone requires careful attention to surroundings.This experience also deepened my interest in aviation technology and gave me exposure to another aspect of the aerospace field beyond traditional aircraft, giving me a small feel of engineering an aircraft through the construction of my personal drone..]",
    imagePath:"images/Photos/Aviation related/Photo from Roydenlam.jpg",
    certificatePath: "images/Certificates/Royden Lam drone certificate.pdf"
  },
  {
    title: "Young Aviator Programme — Beginner Certificate of Completion",
    category: "Aviation",
    date: "[30 November 2024]",
    organisation: "[Aeroviation]",
    description: "[I learnt fundamental aviation knowledge and basic flight principles through the Young Aviator Programme (Beginner). This programme introduced me to concepts such as the primary flight controls and secondary flight controls, flight safety, and airport operations, which are not typically taught in school. I also managed to experience simulator lessons in the Cessna-172 simulator which made lessons more exciting, allowing me to learn and feel outside the textbook. Through this experience, I developed a stronger sense of discipline and responsibility, as I realised flying requires precision and attention to detail]",
    imagePath:"images/Photos/Aviation related/_07A3232.jpg",
    certificatePath: "images/Certificates/Young Aviator - Beginner.pdf"
  },
  {
    title: "Aerospace and Automotive Engineering Programme — Certificate of Participation",
    category: "Engineering / STEM",
    date: "[4 July 2025]",
    organisation: "[Vivarch Enrichmenet Group]",
    description: "[I learnt more about real-world engineering concepts through my participation in the Aerospace and Automotive Engineering Programme. This programme exposed me to how engineering principles are applied in the design and function of aircraft, which are not deeply covered in school. It strengthened my critical thinking and problem-solving skills, as I had to understand how different components work together. With the help of balsa wood, I learned how to create an aircraft that applies proper weight and balance and is able to generate lift to let the aircraft fly.]",
    imagePath:"images/Photos/Aviation related/20250703_131151(0)_converted.jpg",
    certificatePath: "images/Certificates/Cert of participation - Aerospace.pdf"
  },
  {
    title: "Badminton Certificate of Recognition",
    category: "Sports",
    date: "[8 May 2026]",
    organisation: "[West Spring Badminton]",
    description: "[I learnt the importance of perseverance, teamwork, and resilience through my badminton training and competitions. Training and competing in badminton taught me how to push through challenges and improve despite setbacks. It also helped me develop better teamwork and communication skills, as success in the sport also depends on working well with the team. This experience strengthened my discipline and determination, which I can apply not only in sports but also in my academic and personal growth.]",
    imagePath:"images/Photos/Events- activities/Screenshot_20260402_232439_Gallery.jpg",
    certificatePath: "images/Certificates/Badminton certificate.pdf"
  },{
    title: "Create Your Own Newspaper Competition 2025",
    category: "Language",
    date: "[17 October 2025]",
    organisation: "[Committe to Promote Chinese Language Learning]",
    description: "[I learnt the importance of stepping outside my comfort zone and persevering through challenges by participating in the Create Your Own Newspaper Competition 2025. Despite Chinese not being my strongest subject, I pushed through the language barrier and worked closely with my team to contribute meaningfully throughout the process. This experience taught me that collaboration and determination can overcome personal limitations.]",
    imagePath:"images/Photos/Events- activities/IMG-20251017-WA0024.jpg",
    certificatePath: "images/Certificates/Create your own Newspaper Competition 2025.pdf"
  }
];


// ============================================================
// EDIT HERE: Add volunteer experiences
// ============================================================
const volunteerExperiences = [
  {
    title: "Keat Hong Community Club Halloween Fiesta 2024 & 2025",
    organisation: "Keat Hong Community Club",
    description: "[I learnt the importance of community service and teamwork through my volunteering at Keat Hong Community Club's Halloween Fiesta across two consecutive years. Taking on roles such as running booths, setting up, and packing up taught me the effort and coordination that goes behind every community event. This experience deepened my sense of responsibility and gave me a greater appreciation for the people who dedicate their time to help the community]",
    imagePath: "images/Photos/Events- activities/IMG_20260607_214308_526.jpg"
  },
   {
    title: "",
    organisation: "",
    description: "[]",
    imagePath: ""
  },
  {
    title: "",
    organisation: "",
    description: "[]",
    imagePath: ""
  },{
    title: "",
    organisation: "",
    description: "[]",
    imagePath: ""
  },{
    title: "",
    organisation: "",
    description: "[]",
    imagePath: ""
  },
  {
    title: "Emcee",
    role: "[Chinese New Year 2024 and 2025, National Day 2025, and SpringFest 2025]",
    organisation: "West Spring Secondary School",
    description: "[I learnt the importance of confidence, composure, and public speaking through my experiences as emcee across multiple school events, including Chinese New Year 2024 and 2025, National Day 2025, and SpringFest 2025. Standing in front of a large audience and delivering smoothly under pressure taught me how to stay composed, adapt on the spot, and engage a crowd effectively. Each event also deepened my sense of responsibility, as the energy and flow of the event often depended on how well I performed in my role. ]",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(3).jpg"
  },
  {
    title: "TP AMS x Aero Video",
    role: "[Supporting Character]",
    organisation: "Temasek Polytehnic and Aeroviation ",
    date: "[28 April 2026]",
    description: "[I learnt the importance of advocacy and awareness through my involvement in creating a video project on Gender Equality. Contributing to this project deepened my understanding of the inequalities that exist within the aviation industry, and prompted me to reflect on how I can play a part in driving meaningful change. This experience broadened my perspective beyond flying and operations, reminding me that building a better aviation industry requires addressing the people and culture within it as much as the technical aspects.]",
    imagePath: "images/Photos/Aviation related/IMG_7532.MP_converted.jpg"
  }
];


// ============================================================
// EDIT HERE: Add leadership roles
// imagePath: relative path to a photo for this role (shown beside the card).
// Leave imagePath as "" to show a placeholder instead.
// ============================================================
const leadershipRoles = [
   {
    title: "Class Vice-chairperson",
    organisation: "[Class Excos]",
    duration: "[]",
    Description:"",
    imagePath: ""
  },
  {
    title: "Vice President",
    organisation: "[Student Council 23rd Exco]",
    duration: "[3rd April 2025 - 23rd April 2026]",
    Description:"As the Vice President of West Spring's Student Council, I led and supported the planning of key school events such as SpringFest, Teachers’ Day, and Secondary One Orientation. I worked closely with my other EXCOs to coordinate tasks, manage challenges, and ensure smooth execution, strengthening my leadership, communication, and problem-solving skills.",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(9).jpg"
  },
  {
    title: "Student Leader's Investiture",
    organisation: "[Student Council 23rd Exco]",
    Year: "[2025]",
    Description:"As part of the organising team for the Student Leaders’ Investiture, this was my first project working with a new group of EXCO members. Managing responsibilities while adapting to a new team was initially challenging, as we had to align different working styles and expectations. However, through this experience, I gradually built stronger communication and teamwork skills, which allowe me to better understand my teammates and ultimately benefit me in the later projects..",
    imagePath: "images/Photos/Events- activities/IMG-20250403-WA0025.jpg"
  },
  {
    title: "Springfest Organising Committee",
    Years: "2023 and 2025",
    organisation: "[Student Council]",
    Description: "[I supported the planning and coordination of SpringFest by working with the team incharge to manage logistics, delegate tasks, and ensure smooth execution of activities. On top of that and being the emcee for springfest, I also took on the role as a runner to solve any issues that occurred and provided assistance to any booth requiring help. ]",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam (1).jpg"
  },
  {
    title: "Secondary 1 Orientation Leader",
    Years: "2024 and 2025",
    organisation: "[Student Council]",
    Description: "I played a role in guiding and supporting Secondary 1 students during their transition into secondary school life by helping to organise activities and games. Additionally, I also took on the role to be a Orientation Guide leader, helping to faciliate classroom bonding to break the ice. ",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam (2).jpg"
  },
  {
    title: "Teacher's Day Organising Committee",
    organisation: "[Insert School Name]",
   Year: "[2025]",
   Description:"As the Overall-in-Charge for Teachers’ Day, I led the planning and execution of the event, overseeing team coordination, programme flow, and problem-solving on the day. This experience allowed me to better understand how to lead a team based on their individual strengths and abilities to achieve success.",
    imagePath: "images/Photos/Events- activities/IMG_20250905_082242_883.jpg"
  },
  {
    title: "Student Leadership Camp",
    organisation: "[West Spring's Student Leaders]",
    Description: "As the lead planner of the Student Leadership Camp, I worked with other student leaders to design and organise a programme aimed at assessing the potential of the next batch of leaders. Through this experience, I learned to collaborate with a large group of leaders with diverse ideas and perspectives, which strengthened my communication, adaptability, and overall leadership skills.",
    imagePath: "images/Photos/Events- activities/-6190222972753219329_121.jpg"
  }
];


// ============================================================
// EDIT HERE: Aviation flying hours stats
// These appear in the rotating plane section above Leadership.
// planeImage: path to your plane photo (or leave as is for the default)
// ============================================================
const aviationStats = {
  planeImage: "images/Photos/Aviation related/11111111-removebg-preview.png", // ← update to your plane image path
  instructorHours: "22.7",   // ← replace with your actual hours with instructor
  soloHours: "5.7",          // ← replace with your solo hours
  totalHours: "28.4"         // ← replace with your total logged hours
};


// ============================================================
// EDIT HERE: Add competition journey
// ============================================================
const competitionJourney = [
  {
    title: "West Spring Badminton School Team",
    year: "2024",
    organisation: "West Zone Schools Badminton",
    result: "League 2 — 1st Runner Up",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(6).jpg"
  },
  {
    title: "West Spring Badminton School Team",
    year: "2025",
    organisation: "West Zone Schools Badminton / National Schools",
    result: "Top 4 West Zone · Top 12 Nationals",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(4).jpg"
  },
  {
    title: "West Spring Badminton School Team",
    year: "2026",
    organisation: "West Zone Schools Badminton / National Schools",
    result: "Top 4 West Zone · Top 12 Nationals",
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(5).jpg"
  }
];


// ============================================================
// EDIT HERE: Journey's Pictures carousel
// Add as many photos as you like.
// imagePath: relative path to your photo file
// caption: short label shown at the bottom of each slide
// ============================================================
const journeyPhotos = [
  {
    imagePath: "images/Photos/Aviation related/IMG-20260604-WA0312.jpg",
    caption: ""
  },
  {
    imagePath: "images/Photos/Events- activities/IMG-20260621-WA0055.jpg",
    caption: ""
  },
    {
    imagePath: "images/Photos/Aviation related/IMG_3623.jpg",
    caption: ""
  },
  {
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(1).jpg",
    caption: ""
  },
  {
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam.jpg",
    caption: ""
  },
  {
    imagePath: "images/Photos/Aviation related/IMG-20260604-WA0296.jpg",
  },
   {
    imagePath: "images/Photos/Events- activities/IMG-20260110-WA0002.jpg",
  },
   {
    imagePath: "images/Photos/Aviation related/20240225_152851_1.jpg",
  }, 
  {
    imagePath: "images/Photos/Events- activities/Photo from Roydenlam(2).jpg",
  }, 
  {
    imagePath: "images/Photos/Aviation related/20260606_140055.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/20250920_200326.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/20260608_162502_converted.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/IMG-20250702-WA0040.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/IMG_20260608_180525_442.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/IMG_20181126_152723.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/20260608_135246.jpg",
    caption: ""
  },
   {
    imagePath: "images/Photos/Aviation related/IMAG2206.jpg",
    caption: ""
  },
    {
    imagePath: "images/Photos/Aviation related/20251126_132710.jpg",
    caption: ""
  },
   {
    imagePath: "",
    caption: ""
  },
  {
    imagePath: "",
    caption: ""
  },
]


// ============================================================
// EDIT HERE: Teacher Recommendation Letters
// Place your PDF files in: images/recommendations/
// Then update the pdfPath for each letter below.
// If pdfPath is left empty (""), a placeholder will show instead.
// ============================================================
const teacherRecommendations = [
  {
    title: "Teacher Recommendation Letter 1",
    teacherName: "[Mr Faris Iskandar]",
    teacherRole: "[Principal of Flight School (Aeroviation)]",
    pdfPath: "images/Testimonial- Teacher’s recommendation/Lam Kwang Kit Royden (Aeroviation testimonial).pdf"
  },
  {
    title: "Teacher Recommendation Letter 2",
    teacherName: "[Ms Tong Hui Min]",
    teacherRole: "[Subject Teacher, Student Council Teacher and Assistant Year Head]",
    pdfPath: "images/Testimonial- Teacher’s recommendation/Royden Recommedation Letter - Google Docs.pdf"
  },
  {
    title: "Teacher Recommendation Letter 3",
    teacherName: "[Mr Goh Se U]",
    teacherRole: "[CCA (Badminton) Teacher]",
    pdfPath: "images/Testimonial- Teacher’s recommendation/Testimonial for Royden.pdf"
  }
];
