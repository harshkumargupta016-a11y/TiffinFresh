/* =========================================================
   TiffinFresh Editable Sample Data
   ---------------------------------------------------------
   NOTE: Sample menu items, plans, and prices are provided
   for demonstration. Final prices and daily availability
   must be confirmed directly by TiffinFresh.
   ========================================================= */

window.TIFFIN_DATA = {
  // Configurable Business Contact & Form Settings (replace placeholders with your verified details)
  whatsappNumber: '919334793772',
  businessPhoneDisplay: '+91 93347 93772',
  businessEmail: 'harsh.kumargupta016@gmail.com',
  businessAddress: 'Your Kitchen Address, City (Update in data.js)',
  workingHours: 'Lunch & Dinner Slots Available (Confirm timings with TiffinFresh)',
  // Paste your free Web3Forms access key from https://web3forms.com to enable direct email delivery:
  web3formsAccessKey: '',

  siteContent: {
    announcement: 'Free Delivery on orders above ₹499 | Fresh & Homemade Meals',
    heroKicker: 'Freshly Cooked Every Morning',
    heroSubtitle: 'Fresh, homemade tiffin delivered straight to your doorstep. Balanced nutrition, zero preservatives, and authentic Indian warmth in every meal.',
    specialName: 'Paneer Butter Masala',
    specialDesc: 'Rich and creamy cottage cheese simmered in slow-cooked butter tomato gravy, served with 3 phulkas & jeera rice.',
    specialPrice: 120
  },

  menuItems: [
    {
      id: 'paneer-butter-masala-thali',
      name: 'Paneer Butter Masala Thali',
      category: 'Thali',
      diet: 'veg',
      price: 120,
      image: 'assets/images/paneer-butter-masala.jpg',
      description: 'Creamy cottage cheese in slow-simmered tomato butter gravy with 3 phulkas, jeera rice & salad.'
    },
    {
      id: 'dal-tadka-comfort-thali',
      name: 'Dal Tadka Comfort Thali',
      category: 'Thali',
      diet: 'veg',
      price: 99,
      image: 'assets/images/dal-tadka.jpg',
      description: 'Homestyle yellow arhar dal tempered with jeera & garlic, served with 4 rotis, steamed rice & pickle.'
    },
    {
      id: 'homestyle-chicken-thali',
      name: 'Homestyle Chicken Curry Thali',
      category: 'Thali',
      diet: 'non-veg',
      price: 160,
      image: 'assets/images/chicken-thali.jpg',
      description: 'Tender chicken cooked in light ghar-jaisa masala gravy, paired with 3 rotis, jeera rice & onion salad.'
    },
    {
      id: 'punjabi-rajma-chawal',
      name: 'Punjabi Rajma Chawal Bowl',
      category: 'Combos',
      diet: 'veg',
      price: 110,
      image: 'assets/images/rajma-chawal.jpg',
      description: 'Slow-cooked kidney beans in rich onion-tomato gravy over fragrant basmati rice with cucumber raita.'
    },
    {
      id: 'high-protein-paneer-bowl',
      name: 'High-Protein Paneer & Millet Bowl',
      category: 'Protein Bowls',
      diet: 'veg',
      price: 145,
      image: 'assets/images/healthy-bowl.jpg',
      description: 'Seared spiced paneer cubes, sautéed bell peppers, greens & jeera millet for balanced daily nutrition.'
    },
    {
      id: 'egg-curry-rice-combo',
      name: 'Desi Egg Curry & Rice Combo',
      category: 'Combos',
      diet: 'non-veg',
      price: 130,
      image: 'assets/images/hero-thali.jpg',
      description: 'Two boiled eggs simmered in homestyle spiced gravy served with steamed rice, 2 rotis & fresh salad.'
    }
  ],

  subscriptionPlans: [
    {
      id: 'daily',
      name: 'Daily Plan',
      subtitle: 'Flexible single-day trial',
      popular: false,
      prices: {
        veg: { lunch: 99, dinner: 99, both: 185 },
        'non-veg': { lunch: 149, dinner: 149, both: 279 }
      },
      unit: '/day',
      mealsLabel: {
        lunch: '1 Meal • Lunch Only',
        dinner: '1 Meal • Dinner Only',
        both: '2 Meals • Lunch & Dinner'
      }
    },
    {
      id: 'weekly',
      name: 'Weekly Plan',
      subtitle: '7 days rotating home menu',
      popular: true,
      prices: {
        veg: { lunch: 599, dinner: 599, both: 1149 },
        'non-veg': { lunch: 899, dinner: 899, both: 1699 }
      },
      unit: '/week',
      mealsLabel: {
        lunch: '7 Meals • Lunch Only',
        dinner: '7 Meals • Dinner Only',
        both: '14 Meals • Lunch & Dinner'
      }
    },
    {
      id: 'monthly',
      name: 'Monthly Plan',
      subtitle: 'Best value for regular meals',
      popular: false,
      prices: {
        veg: { lunch: 1999, dinner: 1999, both: 3799 },
        'non-veg': { lunch: 2999, dinner: 2999, both: 5699 }
      },
      unit: '/month',
      mealsLabel: {
        lunch: '30 Meals • Lunch Only',
        dinner: '30 Meals • Dinner Only',
        both: '60 Meals • Lunch & Dinner'
      }
    }
  ]
};
