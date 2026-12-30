GRADE BITES – DIGITAL MENU (SHINAS)
Customer menu: https://gradebites.github.io/GRADE-BITES/
Admin: https://gradebites.github.io/GRADE-BITES/admin.html
Waiter station: private link generated in the owner admin panel. Keep the entire
link, including #key=..., private and share it only with Shinas staff.
The old kitchen.html page directs staff to the private waiter station.

OWNER SETUP
Use the designated owner email. Choose your own password via First time? Create
password, confirm the email from Supabase, then sign in. Other emails have no
menu-write permissions. Edit items, prices, English/Arabic descriptions, display
order and photos (JPG/PNG/WebP under 5 MB). Hiding an item removes it from the
customer menu without permanently deleting its information.
The menu refreshes on opening and every minute while open.
New/updated photos upload to the Grade Bites public product-photo bucket.
Generate/replace staff link in admin only when required; doing so invalidates
the previous link. Staff do not need to sign in. They must tap Enable buzzer &
voice once and keep the counter device open, awake and volume up. Bill requests
have a separate tone. Calls use table numbers 1–100; duplicate open calls are
suppressed. The old Firebase configuration is not used. Do not enable public
Firebase read or write rules.

WHATSAPP
The customer places an order using the Shinas WhatsApp number +968 7606 5117.
WhatsApp opens with the order details; the customer must press Send.
Waiter calls and bill requests use the separate Grade Bites backend instead.

BACKEND
Grade Bites uses its own Supabase project qnbptessakyfoplfunbb. The browser
contains only a public publishable key, never a database password or secret key.
Never commit an owner password, auth session or the private waiter link.
