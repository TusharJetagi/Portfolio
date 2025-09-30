// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import firebaseLogo from "./assets/tech_logo/firebase.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import mcLogo from "./assets/tech_logo/mc.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import ECommerce from "./assets/Project_Photos/E-Commerce.png";
import ToDo from "./assets/Project_Photos/ToDo.png";
import RandomAdviseGenerator from "./assets/Project_Photos/RandomAdviseGenerator.png";
import Quiz from "./assets/Project_Photos/Quiz.png";
import MemeGenerator from "./assets/Project_Photos/MemeGenerator.png";
import DBATU from "./assets/Education/DBATU.jpeg";
import MSBTE from "./assets/Education/MSBTE.png";
import Board from "./assets/Education/Board.svg";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Firebase", logo: firebaseLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Compass", logo: mcLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: "E-Commerce Website",
    description:
      "A Simple static responsive shopping platform built using JavaScript, HTML & CSS.",
    image: ECommerce,
    tags: ["HTML", "CSS", "JavaScript"],
    github:
      "https://github.com/TusharJetagi/WebDevelopment-Projects/tree/main/E-Commerce%20Website",
    webapp: "https://e-commerce-javascript-project.netlify.app/",
  },
  {
    id: 1,
    title: "TO-DO List",
    description:
      "A simple and interactive task manager built with JavaScript, HTML, and CSS that allows users to add, mark, and delete tasks, helping them organize daily activities efficiently.",
    image: ToDo,
    tags: ["HTML", "CSS", "JavaScript"],
    github:
      "https://github.com/TusharJetagi/WebDevelopment-Projects/tree/main/To%20Do%20App",
    webapp: "https://todo-list-application-using-html-js.netlify.app/",
  },
  {
    id: 2,
    title: "Random Quote Generator",
    description:
      "Built an application that fetches random quotes from an API and displays them on a web page",
    image: RandomAdviseGenerator,
    tags: ["HTML", "CSS", "JavaScript", "API"],
    github:
      "https://github.com/TusharJetagi/Frontend-Mentor-Projects/tree/main/advice-generator-app-main",
    webapp: "https://random-advice-generator-frontend-ment.netlify.app/",
  },
  {
    id: 3,
    title: "Quiz Web App",
    description:
      "An interactive quiz app built with HTML, CSS & JavaScript that presents multiple-choice questions, tracks scores, and features a countdown timer for each quiz session.",
    image: Quiz,
    tags: ["HTML", "CSS", "JavaScript"],
    github:
      "https://github.com/TusharJetagi/WebDevelopment-Projects/tree/main/Quiz%20Project",
    webapp: "https://quiz-app-javascript-project.netlify.app/",
  },
  {
    id: 4,
    title: "Meme Generator",
    description:
      "A fun web app built with HTML, CSS & JavaScript that fetches memes from an API, allowing users to generate and share random memes with a clean, responsive interface.",
    image: MemeGenerator,
    tags: ["HTML", "CSS", "JavaScript", "API"],
    github:
      "https://github.com/TusharJetagi/WebDevelopment-Projects/tree/main/Meme%20Generator",
    webapp: "https://memes-generator-website.netlify.app/",
  },
];

export const education = [
  {
    id: 0,
    img: DBATU,
    school: "DBATU University, Lonere",
    date: "June 2020 - September 2023",
    grade: "8.72 CGPA",
    desc: "I have completed my Bachelor of Technology (B.Tech) from DBATU University, Lonere. During my time at DBATU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at DBATU University has been instrumental in shaping my technical abilities and professional growth.",
    degree: "Bachelor of Technology - B.Tech",
  },
  {
    id: 1,
    img: MSBTE,
    school: "A.G Patil Polytechnic Institute, Solapur",
    date: "Aug 2018 - Oct 2020",
    grade: "85%",
    desc: "I completed my Diploma in Computer Engineering from A.G Patil Polytechnic Institute, Solapur. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. I gained practical insights into the world of software development. My time at College allowed me to work on projects that applied theoretical concepts to real-world problems.",
    degree: "Diploma",
  },
  {
    id: 2,
    img: Board,
    school: "Haribhai Deokaran High School and Junior College, Solapur",
    date: "Apr 2017 - March 2018",
    grade: "53%",
    desc: "I completed my class 12 education from Haribhai Deokaran High School and Junior College, Solapur. Under the state board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "State Board(XII) - PCMB",
  },
  {
    id: 3,
    img: Board,
    school: "Modern High School, Solapur",
    date: "Apr 2015 - March 2016",
    grade: "74.80%",
    desc: "I completed my class 10 education from Modern High School, Solapur, under the state board, where I studied Science with Computer.",
    degree: "State Board(X), Science with Computer Application",
  },
];
