const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 2, suffix: "+", label: "Years of Development Experience" },
  { value: 6, suffix: "+", label: "Real-World Projects Built" },
  { value: 3, suffix: "+", label: "Training & Hackathons" },
  { value: 500, suffix: "+", label: "Hours Spent on DSA" },
];

const logoIconsList = [
  // {
  //   imgPath: "/images/logos/company-logo-1.png",
  // },
  {
    // imgPath: "/images/logos/company-logo-2.png",
    imgPath: "/images/logos/firebase.png",
  },
  {
    // imgPath: "/images/logos/company-logo-3.png",
    imgPath: "/images/logos/gfg.png"
  },
  // {
  //   imgPath: "/images/logos/company-logo-4.png",
  // },
  {
    // imgPath: "/images/logos/company-logo-5.png",
    imgPath: "/images/logos/github2.png"
  },
  {
    // imgPath: "/images/logos/company-logo-6.png",
    imgPath: "/images/logos/LeetCode2.png"
  },
  {
    // imgPath: "/images/logos/company-logo-7.png",
    imgPath: "/images/logos/postman.png"
  },
  // {
  //   // imgPath: "/images/logos/company-logo-8.png",
  //   imgPath: "/images/logos/udemy.png"

  // },
  {
    imgPath: "/images/logos/company-logo-9.png",

  },
  // {
  //   // imgPath: "/images/logos/company-logo-10.png",
  //   imgPath: "/images/logos/infosys.png"
  // },
  {
    // imgPath: "/images/logos/company-logo-11.png",
    imgPath: "/images/logos/maangler2.png"
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    // name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    // name: "Java",
    modelPath: "/models/java.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    // name: "Node JS",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    // name: "Interactive Developer",
    modelPath: "/models/0.glb",
    scale: 2,
    rotation: [0, 0, 0],
  },
  {
    // name: "Project Manager",
    modelPath: "/models/docker.glb",
    scale: 7,
    rotation: [0, -Math.PI / 4, 0],
  },
  {
    // name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
  {
    // name: "Project Manager",
    modelPath: "/models/3.glb",
    scale: 1.5,
    rotation: [0, 0, 0],
  },
  {
    // name: "Project Manager",
    modelPath: "/models/githubb.glb",
    scale: 2.5,
    rotation: [0, 0, 0],
  },
  {
    // name: "Interactive Developer",
    modelPath: "/models/1.glb",
    scale: 2.5,
    rotation: [0, 0, 0],
  },
];

const expCards = [
  {
    review: "Aditya's dedication to mastering data structures and algorithms was outstanding. His consistency and logical approach were reflected in his high problem-solving accuracy.",
    imgPath: "/images/gfg.png",
    logoPath: "/images/gfgicon.png",
    title: "DSA Trainee",
    date: "January 2024 - March 2024",
    responsibilities: [
      "Solved 100+ DSA problems using Java on GeeksforGeeks and GitHub.",
      "Learned core concepts including arrays, linked lists, recursion, stacks, queues, and hashing.",
      "Improved algorithmic thinking and time-space optimization skills.",
    ],
  },
  {
    review:  "Aditya demonstrated great technical skills and a deep understanding of full stack development during his time with Cipher Schools. His commitment to clean, scalable code and ability to work independently were impressive.",
    imgPath: "/images/cs3.png",
    logoPath: "/images/cslogotwo.png",
    title: "Full Stack Developer Intern",
    date: "September 2024 - December 2024",
    responsibilities: [
      "Led the development of Docker's web applications, focusing on scalability.",
      "Worked with backend engineers to integrate APIs seamlessly with the frontend.",
      "Contributed to open-source projects that were used with the Docker ecosystem.",
    ],
  },
  {
    review: "Aditya brought a blend of creativity and analytical thinking to our outreach campaigns. His tech perspective helped us craft strategies that resonated with students.",
    imgPath: "/images/maangler3.png",
    logoPath: "/images/maanglerlogo2.png",
    title: "Digital Strategy Intern",
    date: "July 2025 - Present",
    responsibilities: [
       "Contributed to campaign planning and digital outreach strategy for student engagement.",
      "Worked on automation tools and analytics to improve lead generation efficiency.",
      "Collaborated cross-functionally to refine content and messaging for target audiences.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Yuvraj Singh",
    mentions: "@__yuvi_rajput13__",
    review:
       "He brought clarity and precision to our complex project requirements, delivering a seamless and highly functional website. His problem-solving mindset and coding expertise are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Yash Rajput",
    mentions: "@ysh_tkr_",
    review:
         "Aditya’s web development skills are impressive. He delivered a robust, scalable e-commerce solution that helped boost our online sales significantly. ",
    imgPath: "/images/client3.png",
  },
  {
    name: "Anmol Thakur",
    mentions: "@_thakuranmol_",
    review:
       "Aditya’s professionalism and passion for development made collaboration smooth and productive. Highly recommended for any work.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Arshdeep Singh",
    mentions: "@arshdeepsingh09",
    review:
       "Working with Aditya was an excellent experience. He revamped our outdated site into a modern, user-friendly platform with great attention to detail and dedication.  ",
    imgPath: "/images/client5.png",
  },
  {
    name: "Aayush Tomar",
    mentions: "@_aayush_tomar",
    review:
       "Aditya transformed our website into a fresh and intuitive platform that is modern and easy to navigate. His work consistently meets high standards.",
    imgPath: "/images/client4.png",
  },
  {
    name: "Rohit Saini",
    mentions: "@__okayrohit",
    review:
       "Aditya fully understood our needs and exceeded expectations by delivering a top-notch website. His skills across frontend and backend development are exceptional. Truly professional and reliable.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    url: "https://www.instagram.com/chaudharyaadityaa",
    imgPath: "/images/insta.png",
  },
  {
    name: "github",
    url: "https://github.com/chaudharyadityaa",
    imgPath: "/images/gh2.svg",
  },
  {
    name: "x",
    url: "https://www.x.com/tomaraditya",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/adityachaudhary01/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
