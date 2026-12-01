import { Subject } from '../types';

export interface ExemplarChapterMeta {
  id: string;
  fileId?: string;
  section: string;
  name: string;
  questionCount?: number;
  ready: boolean;
}

export interface ExemplarBookMeta {
  id: string;
  title: string;
  classLevel: '11' | '12';
  subject: Subject;
  coverBg: string;
  coverAccent: string;
  chapters: ExemplarChapterMeta[];
}

export const EXEMPLAR_BOOKS: ExemplarBookMeta[] = [
  {
    "id": "phy-11",
    "title": "Physics XI",
    "classLevel": "11",
    "subject": "Physics",
    "coverBg": "from-blue-600 to-indigo-700",
    "coverAccent": "EXEMPLAR XI",
    "chapters": [
      {
        "id": "class11-phy-ch02",
        "fileId": "class11-phy-ch02",
        "section": "Physical World & Measurement",
        "name": "Units and Measurements",
        "questionCount": 44,
        "ready": true
      },
      {
        "id": "class11-phy-ch03",
        "fileId": "class11-phy-ch03",
        "section": "Kinematics",
        "name": "Motion in a Straight Line",
        "questionCount": 26,
        "ready": true
      },
      {
        "id": "class11-phy-ch04",
        "fileId": "class11-phy-ch04",
        "section": "Kinematics",
        "name": "Motion in a Plane",
        "questionCount": 35,
        "ready": true
      },
      {
        "id": "class11-phy-ch05",
        "fileId": "class11-phy-ch05",
        "section": "Mechanics",
        "name": "Laws of Motion",
        "questionCount": 42,
        "ready": true
      },
      {
        "id": "class11-phy-ch06",
        "fileId": "class11-phy-ch06",
        "section": "Mechanics",
        "name": "Work, Energy and Power",
        "questionCount": 48,
        "ready": true
      },
      {
        "id": "class11-phy-ch07",
        "fileId": "class11-phy-ch07",
        "section": "Mechanics",
        "name": "System of Particles and Rotational Motion",
        "questionCount": 28,
        "ready": true
      },
      {
        "id": "class11-phy-ch08",
        "fileId": "class11-phy-ch08",
        "section": "Mechanics",
        "name": "Gravitation",
        "questionCount": 38,
        "ready": true
      },
      {
        "id": "class11-phy-ch09",
        "fileId": "class11-phy-ch09",
        "section": "Properties of Bulk Matter",
        "name": "Mechanical Properties of Solids",
        "questionCount": 29,
        "ready": true
      },
      {
        "id": "class11-phy-ch10",
        "fileId": "class11-phy-ch10",
        "section": "Properties of Bulk Matter",
        "name": "Mechanical Properties of Fluids",
        "questionCount": 23,
        "ready": true
      },
      {
        "id": "class11-phy-ch11",
        "fileId": "class11-phy-ch11",
        "section": "Properties of Bulk Matter",
        "name": "Thermal Properties of Matter",
        "questionCount": 27,
        "ready": true
      },
      {
        "id": "class11-phy-ch12",
        "fileId": "class11-phy-ch12",
        "section": "Thermodynamics & Kinetic Theory",
        "name": "Thermodynamics",
        "questionCount": 27,
        "ready": true
      },
      {
        "id": "class11-phy-ch13",
        "fileId": "class11-phy-ch13",
        "section": "Thermodynamics & Kinetic Theory",
        "name": "Kinetic Theory",
        "questionCount": 31,
        "ready": true
      },
      {
        "id": "class11-phy-ch14",
        "fileId": "class11-phy-ch14",
        "section": "Oscillations & Waves",
        "name": "Oscillations",
        "questionCount": 40,
        "ready": true
      },
      {
        "id": "class11-phy-ch15",
        "fileId": "class11-phy-ch15",
        "section": "Oscillations & Waves",
        "name": "Waves",
        "questionCount": 36,
        "ready": true
      }
    ]
  },
  {
    "id": "chem-11",
    "title": "Chemistry XI",
    "classLevel": "11",
    "subject": "Chemistry",
    "coverBg": "from-emerald-600 to-teal-700",
    "coverAccent": "EXEMPLAR XI",
    "chapters": [
      {
        "id": "class11-chem-ch01",
        "fileId": "class11-chem-ch01",
        "section": "Physical Chemistry",
        "name": "Some Basic Concepts of Chemistry",
        "questionCount": 45,
        "ready": true
      },
      {
        "id": "class11-chem-ch02",
        "fileId": "class11-chem-ch02",
        "section": "Physical Chemistry",
        "name": "Structure of Atom",
        "questionCount": 55,
        "ready": true
      },
      {
        "id": "class11-chem-ch03",
        "fileId": "class11-chem-ch03",
        "section": "Inorganic Chemistry",
        "name": "Classification of Elements and Periodicity in Properties",
        "questionCount": 55,
        "ready": true
      },
      {
        "id": "class11-chem-ch04",
        "fileId": "class11-chem-ch04",
        "section": "Inorganic Chemistry",
        "name": "Chemical Bonding and Molecular Structure",
        "questionCount": 68,
        "ready": true
      },
      {
        "id": "class11-chem-ch05",
        "fileId": "class11-chem-ch05",
        "section": "Physical Chemistry",
        "name": "States of Matter",
        "questionCount": 55,
        "ready": true
      },
      {
        "id": "class11-chem-ch06",
        "fileId": "class11-chem-ch06",
        "section": "Physical Chemistry",
        "name": "Thermodynamics",
        "questionCount": 62,
        "ready": true
      },
      {
        "id": "class11-chem-ch07",
        "fileId": "class11-chem-ch07",
        "section": "Physical Chemistry",
        "name": "Equilibrium",
        "questionCount": 54,
        "ready": true
      },
      {
        "id": "class11-chem-ch08",
        "fileId": "class11-chem-ch08",
        "section": "Physical Chemistry",
        "name": "Redox Reactions",
        "questionCount": 38,
        "ready": true
      },
      {
        "id": "class11-chem-ch09",
        "fileId": "class11-chem-ch09",
        "section": "Inorganic Chemistry",
        "name": "Hydrogen",
        "questionCount": 76,
        "ready": true
      },
      {
        "id": "class11-chem-ch10",
        "fileId": "class11-chem-ch10",
        "section": "Inorganic Chemistry",
        "name": "The s-Block Elements",
        "questionCount": 53,
        "ready": true
      },
      {
        "id": "class11-chem-ch11",
        "fileId": "class11-chem-ch11",
        "section": "Inorganic Chemistry",
        "name": "The p-Block Elements",
        "questionCount": 50,
        "ready": true
      },
      {
        "id": "class11-chem-ch12",
        "fileId": "class11-chem-ch12",
        "section": "Organic & Environmental Chemistry",
        "name": "Organic Chemistry: Basic Principles and Techniques",
        "questionCount": 66,
        "ready": true
      },
      {
        "id": "class11-chem-ch13",
        "fileId": "class11-chem-ch13",
        "section": "Organic & Environmental Chemistry",
        "name": "Hydrocarbons",
        "questionCount": 51,
        "ready": true
      },
      {
        "id": "class11-chem-ch14",
        "fileId": "class11-chem-ch14",
        "section": "Organic & Environmental Chemistry",
        "name": "Environmental Chemistry",
        "questionCount": 50,
        "ready": true
      }
    ]
  },
  {
    "id": "math-11",
    "title": "Mathematics XI",
    "classLevel": "11",
    "subject": "Mathematics",
    "coverBg": "from-sky-600 to-cyan-700",
    "coverAccent": "EXEMPLAR XI",
    "chapters": [
      {
        "id": "class11-math-ch01",
        "fileId": "class11-math-ch01",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Sets",
        "questionCount": 58,
        "ready": true
      },
      {
        "id": "class11-math-ch02",
        "fileId": "class11-math-ch02",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Relations and Functions",
        "questionCount": 42,
        "ready": true
      },
      {
        "id": "class11-math-ch03",
        "fileId": "class11-math-ch03",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Trigonometric Functions",
        "questionCount": 76,
        "ready": true
      },
      {
        "id": "class11-math-ch04",
        "fileId": "class11-math-ch04",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Principle of Mathematical Induction",
        "questionCount": 30,
        "ready": true
      },
      {
        "id": "class11-math-ch05",
        "fileId": "class11-math-ch05",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Complex Numbers and Quadratic Equations",
        "questionCount": 50,
        "ready": true
      },
      {
        "id": "class11-math-ch06",
        "fileId": "class11-math-ch06",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Linear Inequalities",
        "questionCount": 28,
        "ready": true
      },
      {
        "id": "class11-math-ch07",
        "fileId": "class11-math-ch07",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Permutations and Combinations",
        "questionCount": 64,
        "ready": true
      },
      {
        "id": "class11-math-ch08",
        "fileId": "class11-math-ch08",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Binomial Theorem",
        "questionCount": 40,
        "ready": true
      },
      {
        "id": "class11-math-ch09",
        "fileId": "class11-math-ch09",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Sequence and Series",
        "questionCount": 36,
        "ready": true
      },
      {
        "id": "class11-math-ch10",
        "fileId": "class11-math-ch10",
        "section": "Coordinate Geometry",
        "name": "Straight Lines",
        "questionCount": 59,
        "ready": true
      },
      {
        "id": "class11-math-ch11",
        "fileId": "class11-math-ch11",
        "section": "Coordinate Geometry",
        "name": "Conic Sections",
        "questionCount": 59,
        "ready": true
      },
      {
        "id": "class11-math-ch12",
        "fileId": "class11-math-ch12",
        "section": "Coordinate Geometry",
        "name": "Introduction to Three Dimensional Geometry",
        "questionCount": 50,
        "ready": true
      },
      {
        "id": "class11-math-ch13",
        "fileId": "class11-math-ch13",
        "section": "Calculus",
        "name": "Limits and Derivatives",
        "questionCount": 79,
        "ready": true
      },
      {
        "id": "class11-math-ch14",
        "fileId": "class11-math-ch14",
        "section": "Algebra, Sets & Trigonometry",
        "name": "Mathematical Reasoning",
        "questionCount": 37,
        "ready": true
      },
      {
        "id": "class11-math-ch15",
        "fileId": "class11-math-ch15",
        "section": "Statistics & Probability",
        "name": "Statistics",
        "questionCount": 46,
        "ready": true
      },
      {
        "id": "class11-math-ch16",
        "fileId": "class11-math-ch16",
        "section": "Statistics & Probability",
        "name": "Probability",
        "questionCount": 43,
        "ready": true
      }
    ]
  },
  {
    "id": "bio-11",
    "title": "Biology XI",
    "classLevel": "11",
    "subject": "Biology",
    "coverBg": "from-rose-600 to-pink-700",
    "coverAccent": "EXEMPLAR XI",
    "chapters": [
      {
        "id": "class11-bio-ch01",
        "fileId": "class11-bio-ch01",
        "section": "Diversity in Living World",
        "name": "The Living World",
        "questionCount": 37,
        "ready": true
      },
      {
        "id": "class11-bio-ch02",
        "fileId": "class11-bio-ch02",
        "section": "Diversity in Living World",
        "name": "Biological Classification",
        "questionCount": 32,
        "ready": true
      },
      {
        "id": "class11-bio-ch03",
        "fileId": "class11-bio-ch03",
        "section": "Diversity in Living World",
        "name": "Plant Kingdom",
        "questionCount": 29,
        "ready": true
      },
      {
        "id": "class11-bio-ch04",
        "fileId": "class11-bio-ch04",
        "section": "Diversity in Living World",
        "name": "Animal Kingdom",
        "questionCount": 45,
        "ready": true
      },
      {
        "id": "class11-bio-ch05",
        "fileId": "class11-bio-ch05",
        "section": "Structural Organisation",
        "name": "Morphology of Flowering Plants",
        "questionCount": 41,
        "ready": true
      },
      {
        "id": "class11-bio-ch06",
        "fileId": "class11-bio-ch06",
        "section": "Structural Organisation",
        "name": "Anatomy of Flowering Plants",
        "questionCount": 51,
        "ready": true
      },
      {
        "id": "class11-bio-ch07",
        "fileId": "class11-bio-ch07",
        "section": "Structural Organisation",
        "name": "Structural Organisation in Animals",
        "questionCount": 47,
        "ready": true
      },
      {
        "id": "class11-bio-ch08",
        "fileId": "class11-bio-ch08",
        "section": "Cell Structure & Function",
        "name": "Cell: The Unit of Life",
        "questionCount": 39,
        "ready": true
      },
      {
        "id": "class11-bio-ch09",
        "fileId": "class11-bio-ch09",
        "section": "Cell Structure & Function",
        "name": "Biomolecules",
        "questionCount": 31,
        "ready": true
      },
      {
        "id": "class11-bio-ch10",
        "fileId": "class11-bio-ch10",
        "section": "Cell Structure & Function",
        "name": "Cell Cycle and Cell Division",
        "questionCount": 43,
        "ready": true
      },
      {
        "id": "class11-bio-ch11",
        "fileId": "class11-bio-ch11",
        "section": "Plant Physiology",
        "name": "Transport in Plants",
        "questionCount": 67,
        "ready": true
      },
      {
        "id": "class11-bio-ch12",
        "fileId": "class11-bio-ch12",
        "section": "Plant Physiology",
        "name": "Mineral Nutrition",
        "questionCount": 39,
        "ready": true
      },
      {
        "id": "class11-bio-ch13",
        "fileId": "class11-bio-ch13",
        "section": "Plant Physiology",
        "name": "Photosynthesis in Higher Plants",
        "questionCount": 58,
        "ready": true
      },
      {
        "id": "class11-bio-ch14",
        "fileId": "class11-bio-ch14",
        "section": "Plant Physiology",
        "name": "Respiration in Plants",
        "questionCount": 43,
        "ready": true
      },
      {
        "id": "class11-bio-ch15",
        "fileId": "class11-bio-ch15",
        "section": "Plant Physiology",
        "name": "Plant Growth and Development",
        "questionCount": 48,
        "ready": true
      },
      {
        "id": "class11-bio-ch16",
        "fileId": "class11-bio-ch16",
        "section": "Human Physiology",
        "name": "Digestion and Absorption",
        "questionCount": 34,
        "ready": true
      },
      {
        "id": "class11-bio-ch17",
        "fileId": "class11-bio-ch17",
        "section": "Human Physiology",
        "name": "Breathing and Exchange of Gases",
        "questionCount": 32,
        "ready": true
      },
      {
        "id": "class11-bio-ch18",
        "fileId": "class11-bio-ch18",
        "section": "Human Physiology",
        "name": "Body Fluids and Circulation",
        "questionCount": 42,
        "ready": true
      },
      {
        "id": "class11-bio-ch19",
        "fileId": "class11-bio-ch19",
        "section": "Human Physiology",
        "name": "Excretory Products and their Elimination",
        "questionCount": 45,
        "ready": true
      },
      {
        "id": "class11-bio-ch20",
        "fileId": "class11-bio-ch20",
        "section": "Human Physiology",
        "name": "Locomotion and Movement",
        "questionCount": 39,
        "ready": true
      },
      {
        "id": "class11-bio-ch21",
        "fileId": "class11-bio-ch21",
        "section": "Human Physiology",
        "name": "Neural Control and Coordination",
        "questionCount": 32,
        "ready": true
      },
      {
        "id": "class11-bio-ch22",
        "fileId": "class11-bio-ch22",
        "section": "Human Physiology",
        "name": "Chemical Coordination and Integration",
        "questionCount": 40,
        "ready": true
      }
    ]
  },
  {
    "id": "phy-12",
    "title": "Physics XII",
    "classLevel": "12",
    "subject": "Physics",
    "coverBg": "from-amber-600 to-orange-700",
    "coverAccent": "EXEMPLAR XII",
    "chapters": [
      {
        "id": "class12-phy-ch01",
        "fileId": "class12-phy-ch01",
        "section": "Electrostatics & Current Electricity",
        "name": "Electric Charges and Fields",
        "questionCount": 31,
        "ready": true
      },
      {
        "id": "class12-phy-ch02",
        "fileId": "class12-phy-ch02",
        "section": "Electrostatics & Current Electricity",
        "name": "Electrostatic Potential and Capacitance",
        "questionCount": 33,
        "ready": true
      },
      {
        "id": "class12-phy-ch03",
        "fileId": "class12-phy-ch03",
        "section": "Electrostatics & Current Electricity",
        "name": "Current Electricity",
        "questionCount": 31,
        "ready": true
      },
      {
        "id": "class12-phy-ch04",
        "fileId": "class12-phy-ch04",
        "section": "Magnetism & EMI",
        "name": "Moving Charges and Magnetism",
        "questionCount": 29,
        "ready": true
      },
      {
        "id": "class12-phy-ch05",
        "fileId": "class12-phy-ch05",
        "section": "Magnetism & EMI",
        "name": "Magnetism and Matter",
        "questionCount": 25,
        "ready": true
      },
      {
        "id": "class12-phy-ch06",
        "fileId": "class12-phy-ch06",
        "section": "Magnetism & EMI",
        "name": "Electromagnetic Induction",
        "questionCount": 31,
        "ready": true
      },
      {
        "id": "class12-phy-ch07",
        "fileId": "class12-phy-ch07",
        "section": "Magnetism & EMI",
        "name": "Alternating Current",
        "questionCount": 31,
        "ready": true
      },
      {
        "id": "class12-phy-ch08",
        "fileId": "class12-phy-ch08",
        "section": "Electromagnetic Waves & Optics",
        "name": "Electromagnetic Waves",
        "questionCount": 32,
        "ready": true
      },
      {
        "id": "class12-phy-ch09",
        "fileId": "class12-phy-ch09",
        "section": "Electromagnetic Waves & Optics",
        "name": "Ray Optics and Optical Instruments",
        "questionCount": 32,
        "ready": true
      },
      {
        "id": "class12-phy-ch10",
        "fileId": "class12-phy-ch10",
        "section": "Electromagnetic Waves & Optics",
        "name": "Wave Optics",
        "questionCount": 23,
        "ready": true
      },
      {
        "id": "class12-phy-ch11",
        "fileId": "class12-phy-ch11",
        "section": "Modern Physics & Electronics",
        "name": "Dual Nature of Radiation and Matter",
        "questionCount": 29,
        "ready": true
      },
      {
        "id": "class12-phy-ch12",
        "fileId": "class12-phy-ch12",
        "section": "Modern Physics & Electronics",
        "name": "Atoms",
        "questionCount": 29,
        "ready": true
      },
      {
        "id": "class12-phy-ch13",
        "fileId": "class12-phy-ch13",
        "section": "Modern Physics & Electronics",
        "name": "Nuclei",
        "questionCount": 26,
        "ready": true
      },
      {
        "id": "class12-phy-ch14",
        "fileId": "class12-phy-ch14",
        "section": "Modern Physics & Electronics",
        "name": "Semiconductor Electronics",
        "questionCount": 40,
        "ready": true
      },
      {
        "id": "class12-phy-ch15",
        "fileId": "class12-phy-ch15",
        "section": "Modern Physics & Electronics",
        "name": "Communication Systems",
        "questionCount": 30,
        "ready": true
      }
    ]
  },
  {
    "id": "chem-12",
    "title": "Chemistry XII",
    "classLevel": "12",
    "subject": "Chemistry",
    "coverBg": "from-violet-600 to-purple-700",
    "coverAccent": "EXEMPLAR XII",
    "chapters": [
      {
        "id": "class12-chem-ch01",
        "fileId": "class12-chem-ch01",
        "section": "Physical Chemistry",
        "name": "Solid State",
        "questionCount": 77,
        "ready": true
      },
      {
        "id": "class12-chem-ch02",
        "fileId": "class12-chem-ch02",
        "section": "Physical Chemistry",
        "name": "Solutions",
        "questionCount": 62,
        "ready": true
      },
      {
        "id": "class12-chem-ch03",
        "fileId": "class12-chem-ch03",
        "section": "Physical Chemistry",
        "name": "Electrochemistry",
        "questionCount": 68,
        "ready": true
      },
      {
        "id": "class12-chem-ch04",
        "fileId": "class12-chem-ch04",
        "section": "Physical Chemistry",
        "name": "Chemical Kinetics",
        "questionCount": 65,
        "ready": true
      },
      {
        "id": "class12-chem-ch05",
        "fileId": "class12-chem-ch05",
        "section": "Physical Chemistry",
        "name": "Surface Chemistry",
        "questionCount": 81,
        "ready": true
      },
      {
        "id": "class12-chem-ch06",
        "fileId": "class12-chem-ch06",
        "section": "Inorganic Chemistry",
        "name": "General Principles and Processes of Isolation of Elements",
        "questionCount": 55,
        "ready": true
      },
      {
        "id": "class12-chem-ch07",
        "fileId": "class12-chem-ch07",
        "section": "Inorganic Chemistry",
        "name": "The p-Block Elements",
        "questionCount": 72,
        "ready": true
      },
      {
        "id": "class12-chem-ch08",
        "fileId": "class12-chem-ch08",
        "section": "Inorganic Chemistry",
        "name": "The d- and f-Block Elements",
        "questionCount": 71,
        "ready": true
      },
      {
        "id": "class12-chem-ch09",
        "fileId": "class12-chem-ch09",
        "section": "Inorganic Chemistry",
        "name": "Coordination Compounds",
        "questionCount": 50,
        "ready": true
      },
      {
        "id": "class12-chem-ch10",
        "fileId": "class12-chem-ch10",
        "section": "Organic & Applied Chemistry",
        "name": "Haloalkanes and Haloarenes",
        "questionCount": 97,
        "ready": true
      },
      {
        "id": "class12-chem-ch11",
        "fileId": "class12-chem-ch11",
        "section": "Organic & Applied Chemistry",
        "name": "Alcohols, Phenols and Ethers",
        "questionCount": 74,
        "ready": true
      },
      {
        "id": "class12-chem-ch12",
        "fileId": "class12-chem-ch12",
        "section": "Organic & Applied Chemistry",
        "name": "Aldehydes, Ketones and Carboxylic Acids",
        "questionCount": 50,
        "ready": true
      },
      {
        "id": "class12-chem-ch13",
        "fileId": "class12-chem-ch13",
        "section": "Organic & Applied Chemistry",
        "name": "Amines",
        "questionCount": 77,
        "ready": true
      },
      {
        "id": "class12-chem-ch14",
        "fileId": "class12-chem-ch14",
        "section": "Organic & Applied Chemistry",
        "name": "Biomolecules",
        "questionCount": 71,
        "ready": true
      },
      {
        "id": "class12-chem-ch15",
        "fileId": "class12-chem-ch15",
        "section": "Organic & Applied Chemistry",
        "name": "Polymers",
        "questionCount": 57,
        "ready": true
      },
      {
        "id": "class12-chem-ch16",
        "fileId": "class12-chem-ch16",
        "section": "Organic & Applied Chemistry",
        "name": "Chemistry in Everyday Life",
        "questionCount": 101,
        "ready": true
      }
    ]
  },
  {
    "id": "math-12",
    "title": "Mathematics XII",
    "classLevel": "12",
    "subject": "Mathematics",
    "coverBg": "from-fuchsia-600 to-rose-700",
    "coverAccent": "EXEMPLAR XII",
    "chapters": [
      {
        "id": "class12-math-ch01",
        "fileId": "class12-math-ch01",
        "section": "Relations, Functions & Algebra",
        "name": "Relations and Functions",
        "questionCount": 62,
        "ready": true
      },
      {
        "id": "class12-math-ch02",
        "fileId": "class12-math-ch02",
        "section": "Relations, Functions & Algebra",
        "name": "Inverse Trigonometric Functions",
        "questionCount": 55,
        "ready": true
      },
      {
        "id": "class12-math-ch03",
        "fileId": "class12-math-ch03",
        "section": "Relations, Functions & Algebra",
        "name": "Matrices",
        "questionCount": 101,
        "ready": true
      },
      {
        "id": "class12-math-ch04",
        "fileId": "class12-math-ch04",
        "section": "Relations, Functions & Algebra",
        "name": "Determinants",
        "questionCount": 58,
        "ready": true
      },
      {
        "id": "class12-math-ch05",
        "fileId": "class12-math-ch05",
        "section": "Calculus",
        "name": "Continuity and Differentiability",
        "questionCount": 105,
        "ready": true
      },
      {
        "id": "class12-math-ch06",
        "fileId": "class12-math-ch06",
        "section": "Calculus",
        "name": "Application of Derivatives",
        "questionCount": 64,
        "ready": true
      },
      {
        "id": "class12-math-ch07",
        "fileId": "class12-math-ch07",
        "section": "Calculus",
        "name": "Integrals",
        "questionCount": 63,
        "ready": true
      },
      {
        "id": "class12-math-ch08",
        "fileId": "class12-math-ch08",
        "section": "Calculus",
        "name": "Application of Integrals",
        "questionCount": 33,
        "ready": true
      },
      {
        "id": "class12-math-ch09",
        "fileId": "class12-math-ch09",
        "section": "Calculus",
        "name": "Differential Equations",
        "questionCount": 77,
        "ready": true
      },
      {
        "id": "class12-math-ch10",
        "fileId": "class12-math-ch10",
        "section": "Vectors & 3D Geometry",
        "name": "Vector Algebra",
        "questionCount": 45,
        "ready": true
      },
      {
        "id": "class12-math-ch11",
        "fileId": "class12-math-ch11",
        "section": "Vectors & 3D Geometry",
        "name": "Three Dimensional Geometry",
        "questionCount": 49,
        "ready": true
      },
      {
        "id": "class12-math-ch12",
        "fileId": "class12-math-ch12",
        "section": "Linear Programming & Probability",
        "name": "Linear Programming",
        "questionCount": 45,
        "ready": true
      },
      {
        "id": "class12-math-ch13",
        "fileId": "class12-math-ch13",
        "section": "Linear Programming & Probability",
        "name": "Probability",
        "questionCount": 108,
        "ready": true
      }
    ]
  },
  {
    "id": "bio-12",
    "title": "Biology XII",
    "classLevel": "12",
    "subject": "Biology",
    "coverBg": "from-lime-600 to-emerald-700",
    "coverAccent": "EXEMPLAR XII",
    "chapters": [
      {
        "id": "class12-bio-ch01",
        "fileId": "class12-bio-ch01",
        "section": "Reproduction",
        "name": "Reproduction in Organisms",
        "questionCount": 49,
        "ready": true
      },
      {
        "id": "class12-bio-ch02",
        "fileId": "class12-bio-ch02",
        "section": "Reproduction",
        "name": "Sexual Reproduction in Flowering Plants",
        "questionCount": 53,
        "ready": true
      },
      {
        "id": "class12-bio-ch03",
        "fileId": "class12-bio-ch03",
        "section": "Reproduction",
        "name": "Human Reproduction",
        "questionCount": 48,
        "ready": true
      },
      {
        "id": "class12-bio-ch04",
        "fileId": "class12-bio-ch04",
        "section": "Reproduction",
        "name": "Reproductive Health",
        "questionCount": 37,
        "ready": true
      },
      {
        "id": "class12-bio-ch05",
        "fileId": "class12-bio-ch05",
        "section": "Genetics & Evolution",
        "name": "Principle of Inheritance and Variation",
        "questionCount": 53,
        "ready": true
      },
      {
        "id": "class12-bio-ch06",
        "fileId": "class12-bio-ch06",
        "section": "Genetics & Evolution",
        "name": "Molecular Basis of Inheritance",
        "questionCount": 71,
        "ready": true
      },
      {
        "id": "class12-bio-ch07",
        "fileId": "class12-bio-ch07",
        "section": "Genetics & Evolution",
        "name": "Evolution",
        "questionCount": 52,
        "ready": true
      },
      {
        "id": "class12-bio-ch08",
        "fileId": "class12-bio-ch08",
        "section": "Biology in Human Welfare",
        "name": "Human Health and Diseases",
        "questionCount": 70,
        "ready": true
      },
      {
        "id": "class12-bio-ch09",
        "fileId": "class12-bio-ch09",
        "section": "Biology in Human Welfare",
        "name": "Strategies for Enhancement in Food Production",
        "questionCount": 77,
        "ready": true
      },
      {
        "id": "class12-bio-ch10",
        "fileId": "class12-bio-ch10",
        "section": "Biology in Human Welfare",
        "name": "Microbes in Human Welfare",
        "questionCount": 58,
        "ready": true
      },
      {
        "id": "class12-bio-ch11",
        "fileId": "class12-bio-ch11",
        "section": "Biotechnology",
        "name": "Biotechnology: Principles and Processes",
        "questionCount": 44,
        "ready": true
      },
      {
        "id": "class12-bio-ch12",
        "fileId": "class12-bio-ch12",
        "section": "Biotechnology",
        "name": "Biotechnology and its Applications",
        "questionCount": 57,
        "ready": true
      },
      {
        "id": "class12-bio-ch13",
        "fileId": "class12-bio-ch13",
        "section": "Ecology & Environment",
        "name": "Organisms and Populations",
        "questionCount": 70,
        "ready": true
      },
      {
        "id": "class12-bio-ch14",
        "fileId": "class12-bio-ch14",
        "section": "Ecology & Environment",
        "name": "Ecosystem",
        "questionCount": 67,
        "ready": true
      },
      {
        "id": "class12-bio-ch15",
        "fileId": "class12-bio-ch15",
        "section": "Ecology & Environment",
        "name": "Biodiversity and Conservation",
        "questionCount": 62,
        "ready": true
      },
      {
        "id": "class12-bio-ch16",
        "fileId": "class12-bio-ch16",
        "section": "Ecology & Environment",
        "name": "Environmental Issues",
        "questionCount": 52,
        "ready": true
      }
    ]
  }
];
