var JPG = [
  "1519699047748-de8e457a634e","1560869713-7d0a29430803"
];                                   // ids whose file is .jpg (add more here if needed)
function mk(dir) {
  return function (id) {
    return "media/VideoAndImages/" + dir + "/photo-" + id + (JPG.indexOf(id) > -1 ? ".jpg" : ".avif");
  };
}
var U = mk("womenimage");            // women + hero + gallery
var M = mk("menimage");              // men

window.SITE = {
  brand: "Aura",
  brandFull: "Aura Unisex Salon",
  city: "Your City",
  since: 2018,
  phone: "+917224068752",
  whatsapp: "917224068752",            // country code + number, no "+" or spaces
  email: "hello@yourdomain.com",
  instagram: "https://instagram.com/yourhandle",
  facebook: "https://facebook.com/yourpage",
  hours: "Mon – Sun · 10:00 AM – 9:00 PM",

  /* Hero video (keep it under ~3 MB, 720p). poster = image shown while the video loads or if it fails.
     posterMobile = portrait crop used on phones. */
  video: { src: "media/VideoAndImages/mainpagevideo1.mp4",
           poster: "media/VideoAndImages/hero-poster.avif",
           posterMobile: "media/VideoAndImages/hero-poster-mobile.avif" },

  stats: [
    { n: 15000, suffix: "+", label: "Happy Clients" },
    { n: 4.9,   suffix: "★", label: "Average Rating", dec: 1 },
    { n: 3,     suffix: "",  label: "Locations" },
    { n: 8,     suffix: "+", label: "Years of Excellence" }
  ],

  why: [
    { icon: "🌍", title: "International Standards", text: "Techniques and products that meet global salon standards." },
    { icon: "🎓", title: "Certified Experts",       text: "Trained stylists and therapists with years of experience." },
    { icon: "💎", title: "Premium Products",        text: "Only trusted, professional-grade brands touch your hair and skin." },
    { icon: "🧼", title: "Hygienic Environment",    text: "Sterilised tools and spotless stations for every client." },
    { icon: "💬", title: "Personal Consultation",   text: "We listen first, so the result suits you and your lifestyle." },
    { icon: "✨", title: "Modern Experience",       text: "A calm, stylish space where you can relax and enjoy." }
  ],

  /* 8 per gender = 2 rows of 4 on desktop */
  services: {
    women: [
      { icon: "✂️", name: "Haircut & Styling",   text: "Precision cuts and styling for every face shape.",       img: U("1562322140-8baeececf3df") },
      { icon: "🎨", name: "Hair Colouring",      text: "Global colour, highlights and balayage.",                 img: U("1560869713-7d0a29430803") },
      { icon: "💆", name: "Hair Spa",            text: "Deep nourishment that restores shine and softness.",      img: U("1522337360788-8b13dee7a37e") },
      { icon: "🌿", name: "Keratin Treatment",   text: "Frizz-free, smooth and manageable hair for months.",      img: U("1519699047748-de8e457a634e") },
      { icon: "💫", name: "Hair Smoothening",    text: "Sleek, straight and glossy results.",                     img: U("1521590832167-7bcbfaa6381f") },
      { icon: "👰", name: "Bridal Makeup",       text: "Complete bridal looks that last through the day.",        img: U("1487412947147-5cebf100ffc2") },
      { icon: "🧖", name: "Facials & Skin Care", text: "Cleansing and glow treatments for every skin type.",      img: U("1570172619644-dfd03ed5d881") },
      { icon: "💅", name: "Nails & Waxing",      text: "Manicure, pedicure, nail art and smooth waxing.",         img: U("1604654894610-df63bc536371") }
    ],
    men: [
      { icon: "💈", name: "Haircut & Styling",   text: "Classic and modern cuts, finished sharp.",                img: M("1503951914875-452162b0f3f1") },
      { icon: "🧔", name: "Beard Trim & Shape",  text: "Clean lines, hot towel and a proper shape-up.",           img: M("1599351431202-1e0f0137899a") },
      { icon: "🪒", name: "Classic Shave",       text: "Straight-razor shave with a relaxing hot towel.",         img: M("1585747860715-2ba37e788b70") },
      { icon: "🎨", name: "Hair Colour",         text: "Natural cover, highlights and bold colour.",              img: M("1605497788044-5a32c7078486") },
      { icon: "💆", name: "Hair Spa",            text: "Scalp care and deep conditioning for strong hair.",       img: M("1621605815971-fbc98d665033") },
      { icon: "🧖", name: "Men's Facial",        text: "Deep cleanse and de-tan for fresh, healthy skin.",        img: M("1512690459411-b9245aed614b") },
      { icon: "🌿", name: "Keratin & Smoothening", text: "Manage frizzy or wavy hair with long-lasting results.", img: M("1493256338651-d82f7acb2b38") },
      { icon: "🤵", name: "Groom Package",       text: "Complete grooming for the big day.",                      img: M("1622286342621-4bd786c2447c") }
    ]
  },

  /* Price list used on services.html – edit freely */
  prices: {
    women: [
      { group: "Hair",  items: [["Haircut", "₹500"], ["Blow dry / Styling", "₹400"], ["Global colour", "₹2,500"], ["Highlights", "₹3,000"], ["Hair spa", "₹1,200"], ["Keratin", "₹5,000"], ["Smoothening", "₹4,500"]] },
      { group: "Skin & Beauty", items: [["Cleanup", "₹800"], ["Signature facial", "₹1,800"], ["De-tan", "₹700"], ["Full-arms wax", "₹400"]] },
      { group: "Bridal & Nails", items: [["Bridal makeup", "₹15,000"], ["Party makeup", "₹3,500"], ["Manicure", "₹600"], ["Pedicure", "₹800"]] }
    ],
    men: [
      { group: "Hair",     items: [["Haircut", "₹300"], ["Hair wash & style", "₹200"], ["Global colour", "₹1,500"], ["Hair spa", "₹900"], ["Keratin", "₹4,000"]] },
      { group: "Beard & Shave", items: [["Beard trim", "₹150"], ["Beard shape-up", "₹250"], ["Classic shave", "₹250"], ["Head massage", "₹300"]] },
      { group: "Skin & Packages", items: [["Cleanup", "₹600"], ["Men's facial", "₹1,200"], ["De-tan", "₹600"], ["Groom package", "₹6,000"]] }
    ]
  },

  /* "Visit our salon" photo slider + grid */
  gallery: [
    "media/VideoAndImages/hero-poster.avif",
    U("1521590832167-7bcbfaa6381f"),
    M("1503951914875-452162b0f3f1"),
    U("1562322140-8baeececf3df")
  ],

  /* map = text that Google Maps will search */
  locations: [
    { name: "Main Branch",   address: "123 Main Street, Your City – 000000", phone: "+91 99999 99999", map: "Your City main street salon" },
    { name: "City Centre",   address: "45 Market Road, Your City – 000000",  phone: "+91 99999 99998", map: "Your City market road" },
    { name: "Garden Branch", address: "7 Garden Lane, Your City – 000000",   phone: "+91 99999 99997", map: "Your City garden lane" }
  ]
};