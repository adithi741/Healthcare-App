import biogut from '../assets/biogut.jpeg'
import calmsleep from '../assets/calmsleep.jpeg'
import delsym from '../assets/delsym.jpeg'
import essentialoil from '../assets/Essential_oil.jpeg'
import herbaltea from '../assets/herbaltea.jpeg'
import ibuprofen from '../assets/ibuprofen.jpeg'
import immuniboost from '../assets/immuniboost.jpeg'
import mucinex from '../assets/mucinex.jpeg'
import neurofocus from '../assets/neurofocus.jpeg'
import omega3oil from '../assets/omega3oil.jpg'
import painfree from '../assets/painfree.jpeg'
import paracetamol from '../assets/paracetamol.jpeg'
import vitaminc from '../assets/vitamin-c.jpeg'
import zincplus from '../assets/zincplus.jpeg'
import aloevera from '../assets/aloevera.jpeg'

const products = [

  {
    id: 1,
    name: 'Paracetamol',
    price: 50,
    oldPrice: 80,
    category: 'Medicines',
    image: paracetamol,
    rating: 4.8,
    reviews: '2.3k',
    badge: '🔥 Best Seller',
    benefits: [
      'Fever Relief',
      'Fast Acting'
    ],
    stock: 'In Stock',
    delivery: 'Delivery in 24 hrs'
  },

  {
    id: 2,
    name: 'Ibuprofen',
    price: 80,
    oldPrice: 120,
    category: 'Medicines',
    image: ibuprofen,
    rating: 4.7,
    reviews: '1.9k',
    badge: '⚡ Fast Relief',
    benefits: [
      'Pain Relief',
      'Reduces Swelling'
    ],
    stock: 'In Stock',
    delivery: 'Free Delivery'
  },

  {
    id: 3,
    name: 'Vitamin C Complex',
    price: 120,
    oldPrice: 180,
    category: 'Supplements',
    image: vitaminc,
    rating: 4.9,
    reviews: '3.1k',
    badge: '🌿 Organic',
    benefits: [
      'Supports Immunity',
      'Energy Booster'
    ],
    stock: 'Only 5 left!',
    delivery: 'Delivery in 24 hrs'
  },

  {
    id: 4,
    name: 'Omega-3 Fish Oil',
    price: 250,
    oldPrice: 350,
    category: 'Supplements',
    image: omega3oil,
    rating: 4.8,
    reviews: '2.5k',
    badge: '❤️ Heart Care',
    benefits: [
      'Heart Support',
      'Brain Health'
    ],
    stock: 'In Stock',
    delivery: 'Free Delivery'
  },

  {
    id: 5,
    name: 'Herbal Tea',
    price: 140,
    oldPrice: 200,
    category: 'Wellness',
    image: herbaltea,
    rating: 4.6,
    reviews: '1.2k',
    badge: '🍃 Relaxing',
    benefits: [
      'Stress Relief',
      'Improves Sleep'
    ],
    stock: 'In Stock',
    delivery: 'Delivery in 2 days'
  },

  {
    id: 6,
    name: 'Essential Oils',
    price: 300,
    oldPrice: 420,
    category: 'Wellness',
    image: essentialoil,
    rating: 4.9,
    reviews: '2.8k',
    badge: '🧘 Wellness',
    benefits: [
      'Aromatherapy',
      'Relaxation'
    ],
    stock: 'Only 2 left!',
    delivery: 'Free Delivery'
  },

  {
    id: 7,
    name: 'Delsym Cough Syrup',
    price: 100,
    oldPrice: 150,
    category: 'Medicines',
    image: delsym,
    rating: 4.5,
    reviews: '1.5k',
    badge: '💊 Trusted',
    benefits: [
      'Cough Relief',
      'Soothes Throat'
    ],
    stock: 'In Stock',
    delivery: 'Delivery in 24 hrs'
  },

  {
    id: 8,
    name: 'Mucinex Tablets',
    price: 100,
    oldPrice: 160,
    category: 'Medicines',
    image: mucinex,
    rating: 4.6,
    reviews: '1.7k',
    badge: '⚡ Quick Relief',
    benefits: [
      'Cold Relief',
      'Clears Congestion'
    ],
    stock: 'In Stock',
    delivery: 'Free Delivery'
  },

  {
    id: 9,
    name: 'Aloe Vera Gel',
    price: 180,
    oldPrice: 240,
    category: 'Personal Care',
    image: aloevera,
    rating: 4.8,
    reviews: '2.4k',
    badge: '🌿 Skin Care',
    benefits: [
      'Hydrates Skin',
      'Cooling Effect'
    ],
    stock: 'Only 4 left!',
    delivery: 'Delivery in 24 hrs'
  },

  {
    id: 10,
    name: 'CalmSleep Gummies',
    price: 220,
    oldPrice: 320,
    category: 'Wellness',
    image: calmsleep,
    rating: 4.9,
    reviews: '3k',
    badge: '🌙 Sleep Support',
    benefits: [
      'Better Sleep',
      'Stress Relief'
    ],
    stock: 'In Stock',
    delivery: 'Free Delivery'
  },

  {
    id: 11,
    name: 'ImmuniBoost Syrup',
    price: 160,
    oldPrice: 230,
    category: 'Supplements',
    image: immuniboost,
    rating: 4.7,
    reviews: '2.2k',
    badge: '🛡️ Immunity',
    benefits: [
      'Boosts Immunity',
      'Daily Wellness'
    ],
    stock: 'In Stock',
    delivery: 'Delivery in 24 hrs'
  },

  {
    id: 12,
    name: 'Zinc Plus Capsules',
    price: 190,
    oldPrice: 260,
    category: 'Supplements',
    image: zincplus,
    rating: 4.6,
    reviews: '1.6k',
    badge: '💪 Daily Health',
    benefits: [
      'Improves Immunity',
      'Supports Recovery'
    ],
    stock: 'Only 6 left!',
    delivery: 'Free Delivery'
  },

  {
    id: 13,
    name: 'PainFree Relief Gel',
    price: 130,
    oldPrice: 180,
    category: 'Personal Care',
    image: painfree,
    rating: 4.7,
    reviews: '1.9k',
    badge: '🔥 Hot Deal',
    benefits: [
      'Muscle Relief',
      'Instant Cooling'
    ],
    stock: 'In Stock',
    delivery: 'Delivery in 24 hrs'
  },

  {
    id: 14,
    name: 'BioGut Probiotic',
    price: 260,
    oldPrice: 360,
    category: 'Supplements',
    image: biogut,
    rating: 4.8,
    reviews: '2.1k',
    badge: '🦠 Gut Health',
    benefits: [
      'Improves Digestion',
      'Healthy Gut'
    ],
    stock: 'Only 3 left!',
    delivery: 'Free Delivery'
  },

  {
    id: 15,
    name: 'NeuroFocus Capsules',
    price: 320,
    oldPrice: 450,
    category: 'Wellness',
    image: neurofocus,
    rating: 4.9,
    reviews: '3.4k',
    badge: '🧠 Brain Boost',
    benefits: [
      'Improves Focus',
      'Mental Clarity'
    ],
    stock: 'In Stock',
    delivery: 'Delivery in 24 hrs'
  }

]

export default products