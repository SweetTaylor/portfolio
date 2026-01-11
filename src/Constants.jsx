import AUTOMATION from "./Assets/Projects/3automation.jpg";
import COAST from "./Assets/Projects/coast.jpg";
import DROPSHIP from "./Assets/Projects/dropship.jpg";
import GOOD_FOOD_DISCOUNTS from "./Assets/Projects/goodFoodDiscounts.png";
import GUAMEDIA from "./Assets/Projects/guamedia.jpg";
import HSP from "./Assets/Projects/hsp.png";
import CARGO from "./Assets/Projects/cargo.jpg";
import FEEDBACK from "./Assets/Projects/feedback.jpg";
import MEMBER from "./Assets/Projects/member.jpg";
import COURIER from "./Assets/Projects/courier.png";
import EXTRACARE from "./Assets/Projects/extracare.jpg";
import TRANSPORT from "./Assets/Projects/transport.jpg";



export const PROJECTS = [
  {
    image: CARGO,
    name: "Cargo App",
    technologyUsed: "ReactJs, Javascript, Redux, Expo",
    description: "The Cargo App is an internal Warehouse Management System (WMS) designed to streamline logistics. It empowers warehouse staff to digitize incoming inventory by scanning QR codes and barcodes. The app facilitates real-time data synchronization with the central server via RESTful API integrations, while a comprehensive dashboard provides live analytics and status updates for each warehouse function.",
  },
  {
    image: FEEDBACK,
    name: "Feedback App",
    technologyUsed: "eactJs, Javascript, Firebase, Expo",
    description: "The Feedback App is a dedicated Tablet-based Customer Experience (CX) solution deployed at service counters. I served as the lead Product Designer and Developer for this project, translating business requirements into high-fidelity UI/UX wireframes before engineering the final React Native application. This end-to-end ownership ensured that the high-engagement UX design was perfectly preserved in the final production-ready code, enabling management to capture instant, accurate data on staff performance..",
  },
  {
    image: MEMBER,
    name: "MEMBER App",
    technologyUsed: "ReactNative, Javascript, Redux, Expo",
    description: "The Member App is a comprehensive E-commerce logistics platform designed to give customers full control over their shipping lifecycle. The application enables users to generate and print digital waybills, schedule on-demand pickups, and access a real-time pricing calculator. With integrated live tracking, customers can monitor their parcels from dispatch to delivery, ensuring a transparent and reliable shipping experience.",
  },
  {
    image: COURIER,
    name: "Courier App",
    technologyUsed: "ReactJs, Javascript, Redux, Firebase, React Native Cli",
    description: "The Courier App is a robust field-service tool designed for high-efficiency delivery operations. It streamlines the entire last-mile process by allowing couriers to manage supervisor-assigned tasks or self-assign urgent pickups. Leveraging real-time geolocation services, the app enables precise tracking of delivery routes, while integrated scanning and mobile printing capabilities ensure that waybills are processed and verified instantly at the point of delivery.",
  },
  {
    image: EXTRACARE,
    name: "Extracare App",
    technologyUsed: " Typescript, Redux, Superbase, React Native Cli",
    description: "The Waybill Management System serves as the administrative backbone of the logistics operations. It facilitates the end-to-end lifecycle of shipping documentation through digital generation, thermal printing, and multi-channel sharing. Designed for operational transparency, the platform includes a robust reporting engine for real-time monitoring of delivery performance, protected by a secure administrative tier for sensitive data management and audit-ready corrections",
  },
  {
    image: TRANSPORT,
    name: "Transport App",
    technologyUsed: "ReactJs, Typescript, Redux, Superbase",
    description: "The Driver Waypoints Tracker is a sophisticated enterprise solution engineered to optimize internal fleet management. This application empowers drivers with high-precision geospatial logging, allowing them to record exact GPS coordinates, incremental mileage, and situational remarks at every critical waypoint. By integrating a centralized vehicle assignment system and a comprehensive historical audit log, the platform ensures total operational transparency, enhanced trip accountability, and streamlined data collection for business logistics.",
  }
  // ,
  // {
  //   image: HSP,
  //   name: "HSP (Health Solution Plus)",
  //   technologyUsed: "ReactJs, Javascript, Redux",
  //   description: "This is a Healthcare sector project which would be developed as replica of a desktop application. My responsibilities in this project are to develop UI, perform searching of medical codes and categories, addition/updation of codes and categories.",
  //   url: "",
  // },
  // {
  //   image: DROPSHIP,
  //   name: "DropShip Shopify App",
  //   technologyUsed: "Shopify, React, typescript, polaris, GraphQL, Nodejs, Koajs",
  //   description: "It is customized clothes shopify app which fetch order from store and give option to customize product and send detail to store owner. Also maintain tracking etc of product.",
  //   url: "",
  // },
  // {
  //   image: GOOD_FOOD_DISCOUNTS,
  //   name: "GoodFoodDiscounts",
  //   technologyUsed: "ReactNative, Javascript, Redux",
  //   description: "Good food discouts app is similar like swiggy. Food and hotel can be searched and can be order. Even has facility to add coupan. You can add food in favourite list.",
  //   url: "",
  // },
];

export const SKILLS = [
  { name: "ReactJs", initialRating: 4 },
  { name: "React-Native", initialRating: 4 },
  { name: "JavaScript", initialRating: 4 },
  { name: "Redux", initialRating: 4 },
  { name: "Nodejs", initialRating: 3 },
  { name: "Html", initialRating: 4 },
  { name: "CSS", initialRating: 4 },
  { name: "Unit-Testing(Jest)", initialRating: 3 },
  { name: "TypeScript", initialRating: 4 },
  { name: "Superbase", initialRating: 4 },
  { name: "Firebase", initialRating: 4 },
  { name: "Apple Store Deployment", initialRating: 4 },
    { name: "Google Play Store Deployment", initialRating: 4 },
    { name: "Google Service", initialRating: 4 },
     { name: "Git", initialRating: 4 },
];

export const TOOLS = ["Visual Studio Code", "Git", "Npm (Node Package Manager)", "Window", "Linux", "Mac Os", "Figma", "Android Studio", "Testflight", "Expo", "Gradle", , "ReastApi"]
