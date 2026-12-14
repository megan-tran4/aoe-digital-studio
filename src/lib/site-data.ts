export const asset = (name: string) => `https://framerusercontent.com/images/${name}`;

export const images = {
  heroPink: asset("Arf3aUkT7ZNCVqfbGJLbwhxxb3o.png"),
  heroTeal: asset("nQ8nb8nTwQGbESbGhYY5dL7olpM.png"),
  heroOrange: asset("HAhQhAvNKVW3rx1nxeBKrG25Y8.png"),
  missionOne: asset("BtkyKgaaLhxEGdljusEnrvzf5yo.png"),
  missionTwo: asset("niVYnVDdg9vqgpDsuzbPmC3Jmy0.png"),
  autumn: asset("aJmFIiqlQA6YytOK52HpOMHep0.png"),
  discover: asset("9DZVnWrfYucnIMYXXiVKqOKmRF8.png"),
  blueBanner: asset("XJ1h1RGWkJodtOIRg10yqvjHuJw.png"),
  roseBanner: asset("T5DhRAT2Q1CHKryX1J5FxWlz44.png"),
  orangeBanner: asset("dEKtzTjvlQQndBSnLmKGGGooXk.png"),
  president: asset("pueyljIGInnWnUmhJRH3RA9GF4k.jpeg"),
  spotlight: asset("8656Xcqtx4o6Wsgw6Wylu0gXY.jpg"),
  familyTree: asset("vI3XG319DCcVI3V1DNxS7fOo0.svg"),
};

export type EventItem = {
  title: string;
  date: string;
  description: string;
  tag: string;
  image: string;
};

export const events: EventItem[] = [
  {
    title: "Brewlab Study Party",
    date: "Oct 3, 2025",
    description: "Our annual scholarship event held at Brewlab, where sisters buy drinks and study together!",
    tag: "Scholarship",
    image: asset("OPvwSawMkoiouUAfn1MashaoubI.jpeg"),
  },
  {
    title: "Curtis Orchard",
    date: "Oct 4, 2025",
    description: "Our annual Curtis Orchard trip in the fall!",
    tag: "Social",
    image: asset("tDzAc1CMDsRA5P240ObameFAz8.jpeg"),
  },
  {
    title: "Bid Day",
    date: "Jan 30, 2025",
    description: "PNMs received their bids!",
    tag: "Vice President",
    image: asset("lDAFL9AmyB4IVjbZKT6fEOVBQ9w.jpeg"),
  },
  {
    title: "Senior Send-off",
    date: "Dec 6, 2025",
    description: "We said goodbye to our wonderful seniors, who graduated in Fall '25!",
    tag: "Alum",
    image: asset("YYBkPASemd36NitnteThVjkXg.jpeg"),
  },
  {
    title: "Formal",
    date: "Oct 11, 2025",
    description: "Our annual semi-formal in the fall!",
    tag: "Social",
    image: asset("oCeCaTd3I5cqPgPDLFCywvDmfPs.jpeg"),
  },
  {
    title: "Secret Santa/Holiday Exchange",
    date: "Jan 14, 2025",
    description: "AOE sisters had fun exchanging white elephant/secret santa gifts for the holiday season!",
    tag: "SIsterhood",
    image: asset("20BHPbI9c1hHXzfKeuEFSQClvU.jpg"),
  },
  {
    title: "Engineering Open House",
    date: "Apr 5, 2025",
    description: "We presented our AI photobooth at Engineering Open House!",
    tag: "EOH",
    image: asset("K8Ld4aciF9i893mISsmVGupYc.webp"),
  },
  {
    title: "Big/Little Photoshoot",
    date: "Mar 25, 2025",
    description: "Newly initiated candidates had the opportunity to bond with their families as well as bigs and littles!",
    tag: "Historian",
    image: asset("M6tx01w61afRjlPwJnaVYZuMtg.jpeg"),
  },
];

export const homeEvents = [events[1]!, events[6]!, events[3]!];
export const aboutEvents = [events[1]!, events[6]!, events[3]!, events[4]!, events[7]!, events[0]!];

export const faqs = [
  {
    question: "How can I join?",
    answer: "Check out our recruitment page for more info!",
  },
  {
    question: "What majors are accepted?",
    answer: "Aeronautical and Astronautical Engineering, Agricultural Engineering, Animal Science, Astronomy, Bioengineering, Biology (IB/MCB), Chemical Engineering, Chemistry, Civil and Environmental Engineering, Computer Engineering, Computer Science, Electrical Engineering, Engineering Mechanics, Engineering Physics, Engineering Undeclared, Systems Engineering and Design, Industrial Engineering, Industrial Design, Information Science, Materials Science and Engineering, Mathematics, Mechanical Engineering, Nuclear Engineering, Physics, Statistics & Computer Science. If your major is not listed as accepted, don’t worry! We may still be able to accept you! Please contact us for more details.",
  },
  {
    question: "What makes AOE different from other sororities?",
    answer: "We pride ourselves on being a unique blend of social and professional development. We focus on female empowerment, particularly within STEM fields, while also fostering a strong sense of community and sisterhood. We are not a traditional, \"cult-like\" sorority; we are down-to-earth, focused on personal and professional growth, and offer a supportive network of women with diverse interests. We are driven by a desire to make a positive impact on our community.",
  },
  {
    question: "Does AOE have a house or haze?",
    answer: "Nope and nope! AOE does not have a physical house, which allows us to be more flexible and accessible to our members. Instead of focusing on maintaining a property, we invest in creating meaningful experiences and opportunities for our sisters. We are also deeply committed to providing a safe and welcoming environment. Hazing is strictly prohibited and has no place in our organization. We believe in building sisterhood through positive interactions, mutual respect, and shared experiences.",
  },
  {
    question: "What is the time commitment involved in being a member?",
    answer: "The time commitment varies depending on your level of involvement. We encourage members to participate in meetings, events, and community service activities. We understand that academics come first, and we strive to be flexible and supportive of each member's individual schedule.",
  },
  {
    question: "What are the financial obligations of membership?",
    answer: "There are dues associated with membership, which help cover the costs of events, activities, and chapter operations. We are transparent about our financial obligations, and details will be provided during recruitment. We also offer payment plans and explore options to make membership accessible.",
  },
  {
    question: "Is AOE accepting of diverse individuals?",
    answer: "Absolutely! We are committed to fostering an inclusive and welcoming environment for all individuals regardless of race, ethnicity, religion, sexual orientation, gender identity, socioeconomic background, or ability. We celebrate diversity and believe it strengthens our sisterhood.",
  },
];

export const executives = [
  { name: "Zoeya Khan", role: "President", email: "zoeyak2@illinois.edu", image: asset("LsTe7vhEMaPn3uksxXCaoiNA.jpg") },
  { name: "Rebecca Sulko", role: "Vice President", email: "rsulko2@illinois.edu", image: asset("8Z5JG8unLCFaNFU1QMhPCIFHdQ.jpg") },
  { name: "Diya Chaturvedula", role: "Membership Education Director", email: "nchat3@illinois.edu", image: asset("Upw7Nf3sogEI4nvAUTGeCdnC8w.jpg") },
  { name: "Noor Azhar", role: "Secretary", email: "nazhar3@illinois.edu", image: asset("uXgMQjDytkDpn9TCk5KQFeTsg.jpg") },
  { name: "Kassie Xue", role: "Treasurer", email: "kexinx21@gmail.com", image: asset("BR3v2Jxf5ckWp4M533dYMYiMbdg.jpg") },
];

export const instagramUrl = "https://www.instagram.com/aoe_theta/";
export const interestFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSd_OsvWr0JDRvg8UEiXjn1-O_UsDNxN6xAh4uZ-AsXZvBKmdw/viewform";
