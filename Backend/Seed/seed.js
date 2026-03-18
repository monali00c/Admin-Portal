const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Content = require('../models/Content'); 


const data = [
  {
    headline: 'Why Prime Numbers Matter',
    content: 'Prime numbers are the building blocks of many mathematical systems and are used in cryptography.',
    subjectTag: 'Mathematics',
    topic: 'Number Theory — Primes',
    country: 'India',
    curriculum: 'CBSE',
    age: 15,
    status: 'pending_image',
    imageUrl: 'https://example.com/images/primes.png',
    flaggedForReview: false,
  },
  {
    headline: 'Understanding the Pythagorean Theorem',
    content: 'The Pythagorean theorem explains the relationship between the sides of a right triangle.',
    subjectTag: 'Mathematics',
    topic: 'Geometry — Triangles',
    country: 'Singapore',
    curriculum: 'MOE Syllabus',
    age: 14,
    status: 'pending_text',
    imageUrl: 'https://example.com/images/pythagoras.png',
    flaggedForReview: false,
  },
  {
    headline: 'The Power of Algebra',
    content: 'Algebra allows us to represent unknown quantities with variables and solve equations.',
    subjectTag: 'Mathematics',
    topic: 'Algebra — Linear Equations',
    country: 'China',
    curriculum: 'National Curriculum',
    age: 13,
    status: 'final_approval_pending',
    imageUrl: 'https://example.com/images/algebra.png',
    flaggedForReview: true,
  },
  {
    headline: "Newton's Laws of Motion",
    content: "Newton's laws explain how objects move and how forces affect motion.",
    subjectTag: 'Physics',
    topic: 'Mechanics — Motion',
    country: 'Japan',
    curriculum: 'MEXT Curriculum',
    age: 14,
    status: 'pending_image',
    imageUrl: 'https://example.com/images/newton_laws.png',
    flaggedForReview: false,
  },
  {
    headline: 'How Electricity Flows',
    content: 'Electric current flows through conductors and powers modern technology.',
    subjectTag: 'Physics',
    topic: 'Electricity — Circuits',
    country: 'India',
    curriculum: 'ICSE',
    age: 13,
    status: 'pending_text',
    imageUrl: 'https://example.com/images/electric_circuit.png',
    flaggedForReview: false,
  },
  {
    headline: 'The Nature of Light',
    content: "Light behaves both as a wave and as a particle, making it one of physics' most fascinating phenomena.",
    subjectTag: 'Physics',
    topic: 'Optics — Light',
    country: 'Singapore',
    curriculum: 'MOE Syllabus',
    age: 15,
    status: 'final_approval_pending',
    imageUrl: 'https://example.com/images/light.png',
    flaggedForReview: true,
  },
  {
    headline: 'How Photosynthesis Works',
    content: 'Plants convert sunlight into chemical energy using water and carbon dioxide.',
    subjectTag: 'Biology',
    topic: 'Plant Biology — Photosynthesis',
    country: 'China',
    curriculum: 'National Curriculum',
    age: 12,
    status: 'pending_image',
    imageUrl: 'https://example.com/images/photosynthesis.png',
    flaggedForReview: false,
  },
  {
    headline: 'The Human Digestive System',
    content: 'The digestive system breaks down food into nutrients the body can absorb.',
    subjectTag: 'Biology',
    topic: 'Human Biology — Digestion',
    country: 'India',
    curriculum: 'CBSE',
    age: 13,
    status: 'pending_text',
    imageUrl: 'https://example.com/images/digestion.png',
    flaggedForReview: false,
  },
  {
    headline: 'DNA: The Blueprint of Life',
    content: 'DNA stores genetic information that determines how organisms grow and function.',
    subjectTag: 'Biology',
    topic: 'Genetics — DNA',
    country: 'Japan',
    curriculum: 'MEXT Curriculum',
    age: 15,
    status: 'final_approval_pending',
    imageUrl: 'https://example.com/images/dna_structure.png',
    flaggedForReview: true,
  },
  {
    headline: 'How Computers Process Information',
    content: 'Computers use binary numbers and logic gates to process data and perform calculations.',
    subjectTag: 'Computers',
    topic: 'Computer Science — Binary Systems',
    country: 'Singapore',
    curriculum: 'MOE Syllabus',
    age: 14,
    status: 'pending_image',
    imageUrl: 'https://example.com/images/binary.png',
    flaggedForReview: false,
  },
  {
    headline: 'The Basics of Programming',
    content: 'Programming allows us to instruct computers to perform tasks using logical steps.',
    subjectTag: 'Computers',
    topic: 'Computer Science — Programming',
    country: 'India',
    curriculum: 'CBSE',
    age: 13,
    status: 'pending_text',
    imageUrl: 'https://example.com/images/programming.png',
    flaggedForReview: false,
  },
  {
    headline: 'Understanding Algorithms',
    content: 'Algorithms are step-by-step procedures used to solve problems efficiently.',
    subjectTag: 'Computers',
    topic: 'Computer Science — Algorithms',
    country: 'China',
    curriculum: 'National Curriculum',
    age: 15,
    status: 'final_approval_pending',
    imageUrl: 'https://example.com/images/algorithms.png',
    flaggedForReview: true,
  },
  {
    headline: 'The Internet Explained',
    content: 'The internet connects computers worldwide using networks and communication protocols.',
    subjectTag: 'Computers',
    topic: 'Computer Networks',
    country: 'Japan',
    curriculum: 'MEXT Curriculum',
    age: 14,
    status: 'pending_image',
    imageUrl: 'https://example.com/images/internet.png',
    flaggedForReview: false,
  },
  {
    headline: 'Data and Databases',
    content: 'Databases help store, organize, and retrieve large amounts of information efficiently.',
    subjectTag: 'Computers',
    topic: 'Data Management — Databases',
    country: 'Singapore',
    curriculum: 'MOE Syllabus',
    age: 15,
    status: 'pending_text',
    imageUrl: 'https://example.com/images/database.png',
    flaggedForReview: false,
  },
];
const seed = async () => {
   try {
     await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Content.deleteMany({});  // clear existing data
    console.log('Cleared existing data');
    
    await Content.insertMany(data);
    console.log(`Inserted ${data.length} records`);
    
    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
   } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
   }
};

seed();