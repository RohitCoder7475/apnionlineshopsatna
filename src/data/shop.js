export const shop = {
  name: "Apni Online Shop",
  phones: ["7869074750", "9753277671"],
  address: "In front of ShriRam Darbar Mandir, Govt ITI, Bandhavgarh Colony, Satna, Madhya Pradesh 485001",
  rating: "5.0",
  reviews: 6,
};
export const mapQuery = encodeURIComponent("Apni Online Shop, Govt ITI, Bandhavgarh Colony, Satna 485001");
export const waLink = (msg = "Hello, I have a question about your services.") =>
  `https://wa.me/91${shop.phones[0]}?text=${encodeURIComponent(msg)}`;

export const groups = [
  { title: "Online & Government Services", items: [
    "Online Form", "AAY / Niwas Certificate", "Udhyam Certificate", "Samagra KYC", "Sambal Card",
    "Ayushman Card", "Aadhar Correction", "PAN Card", "Driving Licence", "LIC Kist" ] },
  { title: "Print & Photo", items: ["Print & Xerox", "Passport Size Photo", "Documents File"] },
  { title: "SIM & Mobile", items: ["New SIM (Jio, Airtel, Vi)", "Mobile Components", "Temple & Back Cover"] },
  { title: "Stationery", items: ["Stationery"] },
];
export const quickPicks = ["Online Form", "Aadhar Correction", "Passport Size Photo", "Print & Xerox", "New SIM (Jio, Airtel, Vi)", "Ayushman Card", "PAN Card", "Udhyam Certificate"];
