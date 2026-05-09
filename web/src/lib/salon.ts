/**
 * Single source of truth for everything brand-specific.
 * Change values here, propagate everywhere.
 */
export const SALON = {
  name: "Saloni Studio",
  fullName: "Saloni Studio Unisex Salon",
  tagline: "Saket's most loved unisex salon",
  hindiName: "सलोनी स्टूडियो यूनिसेक्स सालों",
  rating: 4.9,
  reviewCount: 1106,
  yearsOpen: 10, // estimate; confirm with owner
  address: {
    line1: "Shop No. 9 & 10, DDA Market",
    line2: "Block H, Saket",
    city: "New Delhi",
    pincode: "110017",
    landmark: "Near Select Citywalk",
  },
  hours: { open: "10:00 AM", close: "8:00 PM", days: "Open 7 days" },
  phones: {
    primary: "+91 98107 32466",
    primaryRaw: "919810732466",
    reception: "+91 82873 18835",
    receptionRaw: "918287318835",
  },
  social: {
    instagram: "https://www.instagram.com/salonistudiosaket/",
    instagramHandle: "@salonistudiosaket",
    google:
      "https://www.google.com/maps/place/Saloni+Studio+unisex+salon/@28.5275,77.2095",
  },
  brand: {
    productPartner: "L'Oréal Professional",
    womenOwned: true,
  },
  geo: { lat: 28.5275, lng: 77.2095 },
} as const;

export const REVIEWS = [
  {
    name: "Cherise Dias",
    rating: 5,
    text: "I had a lovely experience at SALONI. The hair styling was done very well and the staff paid great attention to detail. I also got a manicure and pedicure which were very relaxing and neatly done. The team is friendly and the service is excellent. Highly recommend!",
    when: "a month ago",
  },
  {
    name: "Shruti Malhotra",
    rating: 5,
    text: "Really happy with their services—professional and well done. The prices are reasonable, and the ambience is lovely with light music that creates a very relaxing environment. Nice little touches like complimentary candies make the experience even better.",
    when: "4 months ago",
  },
  {
    name: "Sudhanshu Kumar",
    rating: 5,
    text: "Had an excellent visit—the staff were professional and friendly, and my stylist really listened to what I wanted. The salon is clean and welcoming, and I'm very happy with my haircut. Reasonably priced too. Highly recommend!",
    when: "4 months ago",
  },
  {
    name: "Sanjib Pal",
    rating: 5,
    text: "I had a great experience! The staff was extremely polite, helpful, and professional. The service was smooth and efficient, and they made sure all my needs were taken care of. Overall, I'm very satisfied and would definitely recommend them to others.",
    when: "4 months ago",
  },
] as const;
