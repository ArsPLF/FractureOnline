export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imagePositionClass?: string;
}

export type PageId = 'home' | 'about' | 'roster' | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'roster', label: 'Team Roster' },
  { id: 'contact', label: 'Contact Us' },
];

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

/**
 * Central team configuration.
 * Populate blank strings below when final team assets, email, and Instagram URL are ready.
 */
export const TEAM_INFO = {
  name: 'Fracture',
  teamNumber: '#37687',
  fullName: 'Fracture #37687',
  organization: 'FIRST Tech Challenge (FTC)',
  location: 'Round Rock, Texas',
  foundingSeason: '2026-27',
  logoUrl: assetUrl('assets/aistudio/FracturePFP_20256d95.jpg'),
  teamPhotoUrl: '',
  workshopPhotoUrl: assetUrl('assets/aistudio/FractureRobot_a4a3c498.jpg'),
  workshopPhotoCaption: 'League Meet 1 Robot in the Pit',
  intro:
    'Fracture is a student-led FIRST Tech Challenge (FTC) robotics team built on innovation, determination, and a passion for engineering. Originating from Quantum Core, we bring competitive experience and multiple finalist appearances. Beyond robotics, we aim to inspire future STEM leaders, engage our community through outreach, and foster creativity, teamwork, and continuous improvement. Through engineering and programming, we turn ambitious ideas into reality.',
  mission:
    'We are Fracture — breaking barriers, building the future. Through robotics, our team, Fracture #37687, challenges convention, engineers bold solutions, and inspires the next generation of STEM leaders.',
  email: 'ftcfract@gmail.com',
  instagramUrl:
    'https://www.instagram.com/fracture37687/?utm_source=ig_web_button_share_sheet',
  instagramHandle: '@fracture37687',
  donationUrl: 'https://hcb.hackclub.com/donations/start/fracture',
  fiscalSponsorshipDescription:
    'Fracture operates under the fiscal sponsorship of Hack Club, a 501(c)(3) nonprofit organization. This arrangement allows us to receive tax-deductible funds from donations and focus on our FTC goals without maintaining a separate nonprofit status.',
};

export const TEAM_ROSTER: TeamMember[] = [
  {
    id: 'abrar-s',
    name: 'Abrar S',
    role: 'Mech Lead/Team Captain',
    bio: "Abrar is also a senior at Chaparral Star Academy and the founder of Fracture Robotics. With over three years of FTC experience, he brings valuable technical and leadership expertise to the team. He leads the robot's CAD design, mechanical development, and construction, overseeing parts procurement, assembly, and testing. As team captain, Abrar also leads the team at competitions and serves as a primary driver alongside Antonio during matches.",
    imageUrl: '',
  },
  {
    id: 'benjamin-p',
    name: 'Benjamin P',
    role: 'Business/Outreach',
    bio: "Benjamin is a senior at Round Rock High School in Texas. He contributes to both business operations and community outreach, coordinating with local schools, community organizations, and other groups to promote the team's initiatives. He also assists with portfolio development, promotional materials, and competition preparation. Benjamin plays an important role in maintaining effective team communication and ensuring the team is well-prepared for upcoming league tournaments.",
    imageUrl: '',
  },
  {
    id: 'abdurrehman-s',
    name: 'Abdurrehman S',
    role: 'Business Lead',
    bio: 'Abdurrehman is a senior at Chaparral Star Academy in Austin, Texas. As Business Lead for Fracture #37687, he oversees engineering portfolio coordination, social media communications, and website management, while leading tournament photography and the development of team presentations.',
    imageUrl: assetUrl('assets/aistudio/Thoughtful_Portrait_in_a_Tufted_Chair_21de0395.png'),
  },
  {
    id: 'antonio-o',
    name: 'Antonio O',
    role: 'Coding Lead',
    bio: "Antonio is a senior at Chaparral Star Academy in Austin, Texas. He leads the development of the robot's autonomous and tele-operated systems. Working alongside Abrar, he ensures the robot's sensors are properly programmed, integrated, and functioning reliably. He utilizes software tools such as Pedro Pathing and Android Studio for robot programming and development.",
    imageUrl: assetUrl('assets/aistudio/Antonio_49ce64a1.jpg'),
    imagePositionClass: 'object-[50%_55%]',
  },
  {
    id: 'firas-s',
    name: 'Firas S',
    role: 'Outreach Lead',
    bio: "Firas is a junior at Chaparral Star Academy in Austin, Texas. He leads the team's outreach communications, engaging with prospective sponsors, managing sponsorship discussions, and helping secure funding opportunities. He also builds relationships with other robotics teams at competitions, strengthening the team's connections within the robotics community. Additionally, Firas coordinates with the coding team, mechanical team, and mentor to assess funding requirements and determine appropriate fundraising and sponsorship goals.",
    imageUrl: '',
  },
];
