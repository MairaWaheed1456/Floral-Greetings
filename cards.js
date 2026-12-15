/* ============================================================
   EDIT THIS FILE TO UPDATE YOUR SHOP  (no programming needed)
   ============================================================ */
const SHOP = {
  name: "Floral Greetings",
  whatsapp: "923335344054",                      // country code + number, no + or 0
  instagram: "https://instagram.com/YOUR_USERNAME" // <-- put your Instagram link here
};

/* ADD A CARD: copy one block { ... }, paste it below, change the text.
   image: put your photo in the "images" folder and write its file name, e.g. "images/rose-birthday.jpg"
          leave "" to show the pretty placeholder.
   category must be exactly one of: Birthday, Anniversary, Thank You, Personalised
   price: numbers only (PKR).
   To REMOVE a card: delete its block. To change a price: change the number. */
const CARDS = [
  { name: "Birthday Blooms",   category: "Birthday",     price: 500, image: "", description: "A cheerful handmade card for their special day." },
  { name: "Make a Wish",       category: "Birthday",     price: 550, image: "", description: "Pressed-flower birthday card with a pastel ribbon." },
  { name: "With Love",         category: "Anniversary",  price: 700, image: "", description: "A sweet keepsake for anniversaries and celebrations." },
  { name: "Always & Forever",  category: "Anniversary",  price: 750, image: "", description: "Layered paper roses with a handwritten message." },
  { name: "Thank You",         category: "Thank You",    price: 450, image: "", description: "A thoughtful way to share your gratitude." },
  { name: "So Much Gratitude", category: "Thank You",    price: 480, image: "", description: "Soft watercolour florals, blank inside for your words." },
  { name: "Made Just for You", category: "Personalised", price: 900, image: "", description: "Custom colours, name and message. Tell us your idea on WhatsApp." },
  { name: "Name & Flowers",    category: "Personalised", price: 950, image: "", description: "Their name in calligraphy, framed by handmade blooms." }
];
