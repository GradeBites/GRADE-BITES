GRADE BITES DIGITAL MENU

1. Keep index.html, Style.css, manifest.json, sw.js and the "pictures" folder together.
2. PRICES: items with price:null show "Price to be confirmed" and cannot be added. Replace null with a
   number (e.g. price:0.900): Classic Cheeseburger, Swiss Smash Burger, Avocado Chicken Burger,
   Seasoned Fries, Chicken Bites, Chicken Tenders.
3. INGREDIENTS: each item has ing:[...] (English) and ingAr:[...] (Arabic). Please check them are correct.
4. PHOTOS IN WHATSAPP: upload the site online, then set siteUrl in CONFIG (top of the script), e.g.
   siteUrl:"https://yourname.netlify.app/". Each ordered item then includes its photo link.
5. WhatsApp number: CONFIG.whatsappNumber. Orders, waiter calls and bill requests all include customer
   name, car/table number, service type and time.
6. ALERT SOUND: plays only on the cafe phone via WhatsApp's own notification (see chat notes).
7. Grade Signature Chicken Burger has no photo yet: add image:"pictures/xxx.jpg" to its line.

CAFÉ BUZZER SCREEN (kitchen.html)
- Photos cannot be attached to a WhatsApp message by a website; WhatsApp only shows a link preview.
  kitchen.html shows every order with its photos, car/table number, and rings a loud buzzer until
  staff tap "Got it". Open it on a cafe tablet/phone/PC and keep it open with the volume up.
- One-time setup: 1) console.firebase.google.com > Add project. 2) Build > Realtime Database > Create
  database. 3) Rules tab: {"rules":{"orders":{".read":true,".write":true}}} then Publish.
  4) Copy the database address (https://xxxx-default-rtdb...firebaseio.com).
  5) Paste it into CONFIG.firebaseUrl in index.html AND FIREBASE_URL in kitchen.html. 6) Upload all files.
- Open yoursite/kitchen.html on the cafe device, tap "Start receiving orders" once.
- Note: those rules let anyone who knows the address read/write orders; fine for a small cafe, not for sensitive data.

ORDER PICTURE
- In the send popup, "Send order as a picture" builds one image (name, car/table number, every item with
  its photo, total). On phones it opens the share sheet: choose WhatsApp, then the cafe chat. On a PC it saves
  the picture and opens the chat so you can attach it with the paperclip. A website cannot pick the chat for you.
