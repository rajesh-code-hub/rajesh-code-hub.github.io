// Everything the site says lives here. Edit this file, then run `node src/build.mjs`.

export const links = {
  site: 'https://rajesh-code-hub.github.io/',
  github: 'https://github.com/rajesh-code-hub',
  linkedin: 'https://www.linkedin.com/in/rajesh-gondaliya-8a40a1190'
};

const Z = 'Zorior Technologies', U = 'Unusedbrain Studio', P = 'Personal project';
const gh = (r) => [['See the code', `https://github.com/rajesh-code-hub/${r}`]];

// shots: files in assets/shots. The first three appear in the page header.
// rows:  challenges, written as [title, problem, what I did].
// built: for apps without challenges yet, written as [title, text].
export const apps = [
  {
    id: 'bagel-market', name: 'Bagel Market', by: Z, icon: 'Bagel_Market.png',
    short: 'Restaurant ordering, five live brands',
    lead: 'Customers browse the menu, place orders and pay in the app. It grew from one restaurant into five live brands, all from one codebase.',
    facts: [['My role', 'Owner, architecture to release'], ['Company', Z], ['Orders', '500+ a day'], ['Users', '1,000+ active'], ['Live brands', '5, from one codebase'], ['Brands set up', '8']],
    links: [['View on the App Store', 'https://apps.apple.com/us/app/id6743494651']],
    shots: ['bm1', 'bm2', 'bm3'],
    rows: [
      ['Every new restaurant needed its own app', 'Separate projects would mean fixing the same bug again for each brand.', "I wrote a script that generates each brand's build, theme, config and app identity from one codebase. Setup now takes a few minutes."],
      ['The app also had to run on Android', 'The first version was written in Objective-C, and the company had no Android developer.', 'I moved the app to Swift first. Later I rebuilt it in Flutter, so one app covers both platforms.'],
      ['Customers order on weak connections', "A menu that won't load, or a cart that empties itself, loses the order.", 'Menus and carts are cached on the phone in SQLite, so browsing and the cart keep working when the signal drops.'],
      ['Card payments had to be secure', 'Restaurants needed in-app checkout that meets card industry rules.', 'I added PCI-compliant card payments with Payroc, and delivery through DoorDash.'],
      ['Memory kept growing', 'Leaks in a busy app end in slowdowns and crashes.', 'I tracked the leaks down with Instruments and fixed them in both the iOS and the Flutter app.']
    ],
    built: [
      ['Theme engine', 'Colors, branding and features are switched by configuration, which makes rebranding fast.'],
      ['Maps', 'With MapLibre, customers save delivery addresses and see restaurant branches on an interactive map.'],
      ['Offers', 'Push notifications tell customers about new offers in real time.']
    ],
    extra: 'brands',
    tech: ['SwiftUI', 'Flutter', 'MVVM', 'Async/await', 'Alamofire', 'FMDB (SQLite)', 'Payroc', 'Stripe', 'DoorDash', 'Firebase', 'MapLibre', 'Kingfisher', 'XCTest', 'Instruments', 'TestFlight'],
    result: 'Five brands are live and three more are set up. A new restaurant is ready in minutes, with no separate project to maintain, and one release covers them all.'
  },
  {
    id: 'fitplan-ai', name: 'FitPlan AI', by: P, icon: 'fitplan.png',
    short: 'Workout plans from the AI on the iPhone',
    lead: 'Describe the workout you want and the AI built into the iPhone writes the plan. Then tap once and the timer runs every set and rest.',
    facts: [['Type', P], ['Platform', 'iOS'], ['AI', 'Runs on the device'], ['Dependencies', 'None']],
    links: gh('fitplan-ai'),
    shots: ['fit-session', 'fit-dashboard', 'fit-plan', 'fit-workouts', 'fit-logs'],
    rows: [
      ['The AI planned sore muscles again', "The model doesn't know what you trained yesterday.", 'I gave it a tool that reads recent sessions. It checks them before it plans, and avoids the same muscles two days in a row.'],
      ['AI answers come back as loose text', 'Turning text into sets, reps and rest times breaks whenever the wording changes.', 'The plan is a Swift type that the model fills in directly, with limits on each value. There is no JSON to parse.'],
      ['The timer had to survive the background', 'iOS suspends an app that leaves the screen, so a timer that counts ticks falls behind.', 'The timer compares end dates with the current time. When you come back, it moves through every step that finished while you were away.'],
      ['Testing a workout takes a whole workout', 'Nobody wants tests that wait 20 minutes.', 'The clock is passed in from outside, so the tests move time forward themselves and finish right away.']
    ],
    tech: ['SwiftUI', 'Foundation Models', 'Tool calling', 'SwiftData', 'Swift Charts', 'Observation', 'MVVM', 'Unit tests'],
    result: 'A full workout planner with no server, no API key and no third-party code. Plans, history and charts stay on the phone.'
  },
  {
    id: 'personalised-librarian', name: 'Personalised Librarian', by: P, icon: 'PersonalizedLibrarian.png',
    short: 'Scan a book and listen to it',
    lead: 'Scan physical books or import PDFs, turn the pages into text, and listen to them with a voice that runs on the phone.',
    facts: [['Type', P], ['Platform', 'iOS'], ['Voices', '53, on the device'], ['Languages', 'Read in 8']],
    links: gh('personalised-librarian'),
    shots: ['pl-player', 'pl-library', 'pl-book', 'pl-books', 'pl-add-book'],
    rows: [
      ['A whole page of speech is slow to make', 'Waiting for the full page means pressing play and hearing nothing.', 'I split the text into short pieces and queue each one as it is ready, so playback starts early. If it catches up, it waits and then carries on by itself.'],
      ['Cloud voices cost money', 'They also stop working without a connection.', 'The Kokoro voice model runs on the iPhone through sherpa-onnx, so listening is free and works offline.'],
      ['The same page was generated twice', 'Making the audio again wastes time and battery.', 'Finished audio is saved on disk. The key includes the voice, speed and text, so only an edited page is made again.'],
      ['Photos of pages are not all clear', 'Dim pages and Hindi text are hard to read from a photo.', 'A page with little text is tried again with an enhanced image. Hindi falls back to a second text reader, Tesseract.']
    ],
    built: [
      ['Scanning and import', 'Photograph pages one by one or many at once, or import a PDF from Files or a web address.'],
      ['Text from pages', 'Vision reads the text on scanned pages, with Tesseract as the fallback for Hindi.'],
      ['Reading progress', 'The library remembers where you stopped in each book, and works offline.']
    ],
    tech: ['SwiftUI', 'SwiftData', 'Vision', 'PDFKit', 'AVFoundation', 'sherpa-onnx', 'Translation', 'Tesseract'],
    result: 'Printed books become a personal library with reading progress, search and audio. Scanning, text reading and speech all run on the phone.'
  },
  {
    id: 'hand-mouse', name: 'Hand Mouse', by: P, icon: 'handmouse.png',
    short: 'Control a Mac with your hand',
    lead: 'The webcam becomes a mouse. Point with your index finger to move, and touch your thumb to click or drag.',
    facts: [['Type', P], ['Platform', 'macOS'], ['Tracking', '21 hand joints'], ['Pointer', '120 updates a second']],
    links: gh('hand-mouse-macos'),
    shots: [], video: 'hand-mouse',
    extra: 'filter',
    rows: [
      ['The pointer shook', 'A hand is never still, and the camera adds its own noise.', 'A median of three frames drops bad readings. A One Euro filter then smooths slow movement a lot and fast movement a little.'],
      ['Movement looked like steps', 'The camera sends 30 to 60 frames a second, and the eye notices the gaps.', 'A 120 Hz timer glides the pointer between camera frames.'],
      ['Clicks fired by accident', 'Fingers look closer together when the hand is far from the camera.', 'I divide the finger distance by the hand size, and use separate limits for press and release.'],
      ['Pinching moved the target', 'Your index finger moves when you pinch, so the click landed beside the button.', 'The pointer freezes during a click and lands where it was aimed. If the hand leaves the frame, a held click is released.']
    ],
    tech: ['SwiftUI', 'Vision', 'AVFoundation', 'CoreGraphics', 'Swift 6 concurrency', 'One Euro filter'],
    result: 'Move, click, double-click and drag without touching the Mac. Camera frames are processed on the Mac and never saved.'
  },
  {
    id: 'tangram', name: 'Tangram', by: P, icon: 'tangram.png',
    short: 'Seven pieces, 132 puzzles',
    lead: 'A landscape puzzle game for iPhone and iPad. Drag the seven classic pieces onto a silhouette and fill it completely.',
    facts: [['Type', P], ['Platform', 'iPhone and iPad'], ['Puzzles', '132'], ['Dependencies', 'None']],
    links: gh('tangram-swiftui'),
    shots: ['tg-game', 'tg-solved', 'tg-levels', 'tg-home'], wide: true,
    rows: [
      ['Many puzzles have more than one answer', 'Comparing with one stored answer would reject a player who solved it another way.', "The game checks the rules instead. A piece must lie inside the shape and not overlap, and the seven pieces have the shape's exact area. Once all seven fit, it is solved."],
      ['Fingers are not precise', 'A piece dropped almost in the right place should fit.', 'The game lines up the corners with nearby corners and tries the smallest move first. If nothing fits, the piece flies back to its box.'],
      ['Hints could lead to a dead end', 'A player may have started a different arrangement.', 'A hint places one piece of a known solution and returns any piece in the way, so seven hints always finish the puzzle.'],
      ['132 puzzles are too many to check by hand', 'One bad puzzle would leave a player stuck.', 'The rules have no UI code in them, so a test solves every puzzle in the game.']
    ],
    tech: ['SwiftUI', 'Observation', 'Gestures', 'Animation', 'Computational geometry', 'Unit and UI tests'],
    result: 'New puzzles are only data. Adding one needs no new code, and the tests prove that it can be solved.'
  },
  {
    id: 'idoor', name: 'iDoor', by: Z, icon: 'iDoor.png', shotName: 'Lock controls',
    short: 'A smart lock opened from the phone',
    lead: "A smart access system that makes your phone the key to your front door. Share the lock with family members and set up fingerprints on it from the app.",
    platform: 'iOS', shots: ['id3', 'id2', 'id1'],
    built: [
      ["Lock control over Bluetooth", "A secure CoreBluetooth layer talks to the hardware directly and controls the lock."],
      ["Live lock status", "A custom protocol reads the state of the hardware in real time, including battery level and lock status."],
      ["Fingerprint setup", "Fingerprints are configured in the app and synced to the lock over Bluetooth."],
      ["Real-time communication", "QuickBlox adds live communication to the smart access system."],
      ["Offline-first history", "Lock operations are logged on the phone and synced with the server."]
    ],
    tech: ["UIKit", "CoreBluetooth (BLE)", "IoT", "QuickBlox", "Alamofire"]
  },
  {
    id: 'dotsignage', name: 'DotSignage', by: Z, icon: 'dotsignage.png',
    short: 'Digital signs, from Raspberry Pi to iPhone',
    lead: "A cloud-based digital signage platform to create, schedule and send media to screens on many kinds of hardware.",
    platform: "Raspberry Pi, Windows, Mac, web, iOS and Android", shots: ['ds1', 'ds3', 'ds5'], wide: true,
    built: [
      ["A custom Raspberry Pi OS", "Built with pi-gen, so a device is dedicated to signage and stays stable."],
      ["Offline playback", "An offline-first system with Drift keeps content playing without internet."],
      ["Schedules by day and hour", "A scheduling engine decides what plays on which day and at which hour."],
      ["Smooth video", "Media Kit renders video with hardware acceleration on every desktop platform."],
      ["Remote control", "Running displays are controlled and monitored in real time through Socket.IO."],
      ["Media sync", "Large media files are synced and cached efficiently across platforms."]
    ],
    tech: ["Flutter", "Raspberry Pi", "Drift (SQLite)", "Media Kit", "Socket.IO", "GoRouter"]
  },
  {
    id: 'priority1-pos-report', name: "Priority1 POS Report", by: Z, icon: 'Priority_Report.png',
    short: "Sales and staff reports for restaurants",
    lead: "The report app for Priority1 POS, a partner of our product Vouch POS. Restaurants check sales, customer, inventory and employee reports on their phone.",
    platform: 'iOS', shots: ['pr2', 'pr3', 'pr4'],
    built: [
      ["Real-time data", "Sales and inventory numbers stay in sync, using SwiftUI and async/await."],
      ["Fast reports", "The networking layer handles large, complex JSON reports with little delay."],
      ["A dashboard for one hand", "Charts and filters are laid out so they are easy to use on a phone with one hand."]
    ],
    tech: ["SwiftUI", "Async/await", "Alamofire", "REST APIs", "MVVM"]
  },
  {
    id: 'uya-aviators', name: 'UYA Aviators', by: Z, icon: 'uya.png',
    short: 'Flight school schedules and logbooks',
    lead: "An app for aviation students and their admins. Admins create and manage the flying schedule, and students keep their flying logs with the admins.",
    platform: 'iOS', shots: ['uya2', 'uya3', 'uya1', 'uya4', 'uya5'],
    built: [
      ["Data for students and admins", "An Alamofire networking layer keeps both sides in sync."],
      ["Airport locations", "Google Places is used to choose and manage airport-based flying locations."],
      ["Documents and logs", "Kingfisher caches images, so flight documents and logs open quickly."],
      ["Notifications", "Firebase Messaging sends schedule changes and approvals in real time."]
    ],
    tech: ["SwiftUI", "MVVM", "Alamofire", "Google Places", "Firebase Messaging", "Kingfisher"]
  },
  {
    id: 'navi-mig', name: 'Navi-Mig', by: Z, icon: 'Navi_Mig.png',
    short: "Service providers on a map",
    lead: "A location information app that shows people particular service providers on a map, in their own language.",
    platform: 'iPhone and iPad', shots: ['nm3', 'nm1', 'nm2'],
    built: [
      ["iPhone and iPad", "A universal app with adaptive layouts for both."],
      ["Several languages", "Localize-Swift switches the language for users around the world."],
      ["Service locations", "Maps show service providers and help people navigate to them."],
      ["Data and images", "Alamofire and Kingfisher load API data and media efficiently."],
      ["Clear feedback", "Loaf messages and IQKeyboardManager keep forms and alerts easy to use."]
    ],
    tech: ["UIKit", "MapKit", "Localize-Swift", "Alamofire", "Kingfisher", "Loaf"]
  },
  {
    id: 'myrai', name: 'Myr.ai', by: Z, icon: 'myrai.png',
    short: "Workspace management made digital",
    lead: "Digitizes workspace management and helps a workplace save energy. A simple plug-and-play app that automates facility management tasks.",
    platform: 'iOS', shots: ['myr3', 'myr1'],
    built: [
      ["Live service management", "Workspace data is synced in real time through Socket.IO."],
      ["Scheduling and bookings", "KVKCalendar and FSCalendar handle complex facility schedules and bookings."],
      ["Adaptive layouts", "Screens are built in code with Cartography."],
      ["Forms with a lot of data", "Material Design text controls keep long forms clear."],
      ["Alerts", "OneSignal sends notifications for automated tasks and energy saving."]
    ],
    tech: ["UIKit", "Socket.IO", "KVKCalendar", "FSCalendar", "Cartography", "Material Design", "OneSignal"]
  },
  {
    id: 'mycookbook', name: 'MyCookBook', by: Z, icon: 'mycb.png',
    short: 'Recipes to keep and share',
    lead: "An easy recipe book. Add any type of recipe, organize your favorites exactly the way you want, and share them with others.",
    platform: 'iOS', shots: ['mycb4', 'mycb3', 'mycb7', 'mycb5', 'mycb6'],
    built: [
      ["Recipe management", "Recipes from different sources are kept together, with custom notes and ratings."],
      ["Video tutorials", "YouTube videos play inside the app for step-by-step instructions."],
      ["Recipe photos", "Kingfisher loads images quickly while people browse."],
      ["Search", "Recipes can be filtered by ingredients, directions and ratings."],
      ["Easy steps", "A segmented control switches between ingredients and cooking steps."]
    ],
    tech: ["UIKit", "Core Data", "YouTube SDK", "Alamofire", "Kingfisher", "Social sharing"]
  },
  {
    id: 'klikster', name: 'Klikster', by: U, icon: 'klikster.png',
    short: "Private photo albums for events",
    lead: "Capture and share memories from your events. Create private photo albums for weddings, parties and more, and share them securely with friends and family.",
    platform: 'iOS', links: [['View on the App Store', 'https://apps.apple.com/in/app/id1494077477']],
    shots: ['kl1', 'kl4', 'kl2', 'kl5', 'kl7', 'kl8'],
    built: [
      ["Live video and chat", "Agora RTC and RTM add real-time video and instant messages for event guests."],
      ["Video processing", "FFmpeg processes videos and media inside private event albums."],
      ["Instant updates", "Firebase keeps content in sync across everyone's devices."],
      ["Album invites", "Branch deep links bring invited guests to the album and help them get started."],
      ["Animations", "Lottie animations and sound waves make sharing media more fun."]
    ],
    tech: ["UIKit", "Agora RTC", "FFmpeg", "Firebase", "Branch SDK", "Lottie"]
  },
  {
    id: 'zenz', name: 'Zenz', by: U, icon: 'zen.png',
    short: 'Send, request and receive money',
    lead: 'A money transfer app. Send, request and receive money from friends and family, with a free account that needs only a mobile number.',
    platform: 'iOS', links: [['View on the App Store', 'https://apps.apple.com/us/app/zenz-money-transfer-app/id1663424084']],
    shots: ['zen1', 'zen3', 'zen5', 'zen4', 'zen6', 'zen7'],
    does: [
      ['Money transfers', 'Send to any mobile number. Transfers between Zenz accounts are free, and money can go to more than 20 countries in Asia and Africa.'],
      ['QR codes', 'Request money with a personal QR code, or scan one to pay a business.'],
      ['Split payments', 'Share a bill with friends and family.'],
      ['Budgets', 'See income and spending by category, with an alert for each transaction.'],
      ['Business accounts', 'Merchants can accept payments and receive transfers.'],
      ['Security', 'Encryption and biometric login protect the account.']
    ],
    built: [
      ['Charts', 'Interactive charts show financial trends and account balances.'],
      ['PDF receipts', 'A receipt is generated automatically for every money transfer.'],
      ['Payment request links', 'Firebase Dynamic Links carry payment requests between people and track referrals.']
    ],
    tech: ['UIKit', 'Charts', 'SimplePDFBuilder', 'Firebase', 'Firebase Dynamic Links']
  },
  {
    id: 'beast-speaks', name: 'Beast Speaks', by: U, icon: 'bs.png',
    short: 'Messages with no internet',
    lead: "Stay connected when the network is down. A communication tool for crisis management, privacy and organized group activities.",
    platform: 'iOS', links: [['View on the App Store', 'https://apps.apple.com/us/app/id6503250249']],
    shots: ['bs2', 'bs1'],
    built: [
      ["Works without internet", "Phones connect to each other over Bluetooth and Wi-Fi, so teams can talk during network failures, shutdowns and natural disasters."],
      ["Private by design", "Messages go directly between devices with MultipeerConnectivity and never pass through the internet."],
      ["Text, voice and files", "People discover nearby devices, then exchange messages, stream voice and transfer files."]
    ],
    tech: ["UIKit", "MultipeerConnectivity", "Peer-to-peer", "Core Data", "QuickLook"]
  },
  {
    id: 'desh-parivahan', name: 'Desh Parivahan', by: U, icon: 'dp.png',
    short: "A marketplace for transport",
    lead: "A transport and logistics marketplace that connects truck owners, transporters and businesses to book and manage freight.",
    platform: 'iOS', shots: ['dp1', 'dp4', 'dp2', 'dp3', 'dp5', 'dp6'],
    built: [
      ["Freight payments", "Razorpay handles booking payments between businesses and transporters."],
      ["Tracking on a map", "Google Maps and Google Places power real-time tracking and location search."],
      ["Several languages", "Localize-Swift serves users in different regions."],
      ["Bid and freight alerts", "OneSignal sends updates on load bids and freight status."],
      ["Images and animation", "Lottie adds animation, and Kingfisher and PINRemoteImage cache images."],
      ["Social sign-in", "People can sign in with Facebook. Alamofire and SwiftyJSON handle the network calls."]
    ],
    tech: ["UIKit", "Razorpay", "Google Maps", "OneSignal", "Localize-Swift", "Lottie", "Alamofire"]
  },
  {
    id: 'nwo-state', name: 'NWO State App', by: U, icon: 'NWO.png',
    short: "A social app that rewards attention",
    lead: "A politically neutral social media platform for the NGO Publicae. Its ad technology rewards people for their attention with STATE tokens.",
    platform: 'iOS', shots: ['nw1', 'nw4', 'nw2'],
    built: [
      ["Token wallet", "A secure crypto wallet manages digital tokens and rewards users with them."],
      ["Community chat", "SendBird provides real-time chat and social features."],
      ["AR tied to places", "ARCL places augmented reality content at real locations."],
      ["Reward ads", "A reward system built on the Google Mobile Ads SDK."],
      ["Video and images", "JPVideoPlayer and Kingfisher keep browsing smooth."]
    ],
    tech: ["UIKit", "SendBird", "ARCL", "Google Mobile Ads", "OneSignal", "JPVideoPlayer"]
  },
  {
    id: 'taxfiller', name: 'TaxFiller', icon: 'TaxFilr.png',
    short: "Tax filing and planning",
    lead: "Tax filing, TDS returns, consultation and planning services in one secure app.",
    platform: 'iOS and Android', shots: ['tf3', 'tf5', 'tf6', 'tf4', 'tf1'],
    built: [
      ["One app for iOS and Android", "Built in Flutter, with Provider for state management."],
      ["Payments", "Razorpay handles tax filing and consultation fees."],
      ["Documents", "Tax files can be uploaded, cropped and compressed in the app."],
      ["Tax data in charts", "fl_chart shows a user's tax data and the status of returns."],
      ["Live updates and secure sign-in", "Firebase and Socket.IO provide real-time updates and multi-factor authentication."],
      ["Tax records", "Records can be saved on the phone and exported as PDFs."]
    ],
    tech: ["Flutter", "Provider", "Dio", "Razorpay", "Firebase", "Socket.IO", "fl_chart"]
  },
  {
    id: 'cranebrainz', name: 'Cranebrainz', icon: 'Cranebrainz.png',
    short: "Field reports for engineers",
    lead: "A collaboration platform for engineers, with real-time updates through daily reports and GPS-verified field data.",
    platform: 'iOS and Android', shots: ['cb1', 'cb2', 'cb3'],
    built: [
      ["One app for iOS and Android", "Built in Flutter, with GetX for state and navigation."],
      ["GPS-verified reports", "The location confirms field reports across project sites."],
      ["Engineering calculations", "Scidart runs scientific computations and engineering analysis in the app."],
      ["PDF reports", "Technical reports can be downloaded, viewed and printed."],
      ["Team notifications", "Real-time alerts keep distributed teams in step on daily tasks."],
      ["Made for the field", "A responsive interface with the camera built in for site photos."]
    ],
    tech: ["Flutter", "GetX", "Dio", "Geolocator", "Scidart", "Firebase Messaging"]
  },
  {
    id: 'mangoleaf', name: 'MangoLeaf', icon: 'mgl.png',
    short: 'Food ordering for one restaurant',
    lead: "The food ordering app of MangoLeaf Restaurant. Customers browse a large menu of Indian, Chinese and Continental dishes and order to their door.",
    platform: 'iOS and Android', shots: ['mgl4', 'mgl5', 'mgl6'],
    built: [
      ["Checkout", "Stripe handles secure payments."],
      ["Addresses and locations", "Google Maps is used to choose the exact delivery address and find the restaurant."],
      ["Sign-in", "People sign in securely with Apple or Google."],
      ["Links to the menu", "App Links open the right menu page directly."],
      ["A polished look", "Shimmer loading effects and custom shapes give the app its style."]
    ],
    tech: ["Flutter", "Stripe", "Google Maps", "App Links", "Apple and Google sign-in", "Secure storage"]
  },
  {
    id: 'fan-poll-world', name: 'Fan Poll World', icon: 'FanPoll.png',
    short: 'Polls with a social feed',
    lead: "A social platform built around interactive polls. People share their opinions and take part in communities around the world.",
    platform: 'iOS and Android', shots: [],
    built: [
      ["Real-time polls", "Built with GetX, so the screens respond as polls change."],
      ["Secure sign-in", "Apple and Google sign-in, with Firebase and secure local storage."],
      ["Notifications", "Firebase Messaging brings people back to polls and conversations."],
      ["Export and share", "Poll data can be saved as a PDF or shared as a screenshot."],
      ["Navigation and media", "Curved navigation and an interactive media viewer."]
    ],
    tech: ["Flutter", "GetX", "Firebase", "Apple and Google sign-in", "Secure storage", "Push notifications"]
  }
];

// The phones in the home page header.
export const slides = [
  ['bagel-market', 'bm1', 'Restaurant ordering app. I own it from architecture to App Store release.'],
  ['fitplan-ai', 'fit-session', 'Plans workouts with the AI built into the iPhone, then runs a hands-free timer.'],
  ['idoor', 'id3', 'Turns the phone into a door key. I built the Bluetooth link to the lock.'],
  ['klikster', 'kl1', 'Private photo albums for weddings, parties and other events, with live video and chat.'],
  ['zenz', 'zen1', 'Send, request and receive money with just a mobile number, and keep track of your budget.'],
  ['personalised-librarian', 'pl-player', 'Scan a book and listen to it. The voice runs on the iPhone.']
];

export const words = ['take orders.', 'coach workouts.', 'unlock doors.', 'work offline.'];
export const figures = [[6, '+', 'years of iOS'], [21, '', 'apps built'], [4, '', 'projects with public code'], [3, '', 'certificates']];

export const stories = [
  ['bagel-market', 'Five restaurants, one codebase', "Every new restaurant wanted its own app. I wrote a script that generates each brand's build, theme and app identity, so a new one is ready in minutes.", 'bm1', 'bm2', 'dark', [['500+', 'orders a day'], ['5', 'live brands'], ['1,000+', 'active users']]],
  ['fitplan-ai', 'A coach that remembers yesterday', 'An AI plan is no use if it trains sore muscles. I gave the on-device model a tool that looks up recent sessions before it writes the next workout.', 'fit-session', 'fit-dashboard', 'tan'],
  ['personalised-librarian', 'Books read aloud, with no server', 'Cloud voices cost money and need a connection. I run the voice model on the iPhone, so scanned books play offline for free.', 'pl-player', 'pl-library', 'light']
];

export const tools = ['Swift', 'SwiftUI', 'UIKit', 'Foundation Models', 'Vision', 'Core Data', 'SwiftData', 'CoreBluetooth', 'XCTest', 'Instruments', 'Payroc', 'Flutter'];

export const jobs = [
  ['Aug 2022 to present', 'Senior iOS Developer, Zorior Technologies', 'I own the Vouch POS ordering app, with builds, tests and releases for every brand. I also built DotSignage, Priority1 POS Report, iDoor and client apps.'],
  ['Jun 2020 to Jul 2022', 'iOS Developer, Unusedbrain Studio', 'I built Klikster, Zenz, Beast Speaks, Desh Parivahan and NWO State App, and reviewed code for the iOS team.']
];
export const education = 'Diploma in Computer Engineering, A.V. Parekh Technical Institute, Rajkot. 2020';

export const certs = [
  ['cert-meta', 'Meta iOS Developer Professional Certificate', 'Meta, on Coursera. June 2026', 'https://coursera.org/verify/professional-cert/Y0ATZUXYTNMG'],
  ['cert-ml', 'Supervised Machine Learning: Regression and Classification', 'DeepLearning.AI and Stanford, on Coursera. May 2026', 'https://coursera.org/verify/FEWOHBQ33F2V'],
  ['cert-udemy', 'SwiftUI: The Complete iOS 16 Developer Bible', 'Udemy, 23.5 hours. April 2023', 'https://ude.my/UC-a1f508c7-2998-43bc-bb24-82435cf27553']
];

// Answers for the "Ask about my work" box. The first entry whose words appear in
// the question wins, so keep narrow topics above broad ones. "app" adds a link.
export const answers = [
  { w: ['hardest', 'difficult', 'challenge', 'proud', 'toughest'], a: 'Hand Mouse. Detecting a hand was easy, but making the pointer feel steady took most of the work. It has two filters, a 120 Hz glide and a lock that holds the pointer still during a click.', app: 'hand-mouse' },
  { w: ['pay', 'payment', 'card', 'stripe', 'razorpay', 'payroc', 'checkout', 'fintech'], a: 'Yes. I added Payroc card payments to the Vouch POS ordering app and Razorpay to a freight app. I also worked on Zenz, a money transfer app.', app: 'bagel-market' },
  { w: ['crypto', 'blockchain', 'wallet', 'web3', 'token'], a: 'Yes. In NWO State App I built the wallet that holds the tokens people earn.', app: 'nwo-state' },
  { w: ['offline', 'internet', 'sync'], a: 'Yes. The ordering app keeps menus and carts in SQLite, DotSignage plays without a connection, and Beast Speaks sends messages between phones with no internet.', app: 'beast-speaks' },
  { w: ['bluetooth', 'ble', 'hardware', 'iot', 'lock'], a: 'Yes. In iDoor I built the CoreBluetooth layer that opens a smart lock, reads its battery and enrolls fingerprints.', app: 'idoor' },
  { w: ['machine learning', 'ml', 'ai', 'llm', 'on-device', 'foundation', 'model'], a: 'Yes, on the device. FitPlan AI plans workouts with Apple Foundation Models and tool calling. Personalised Librarian reads scanned books aloud with a voice model on the iPhone.', app: 'fitplan-ai' },
  { w: ['camera', 'vision', 'ocr', 'scan', 'gesture'], a: 'Yes. Hand Mouse tracks 21 hand joints with Vision, and Personalised Librarian reads text from photos of book pages.', app: 'hand-mouse' },
  { w: ['flutter', 'android', 'cross', 'dart'], a: 'Yes. I rebuilt the restaurant ordering app in Flutter when the company needed Android, and built the DotSignage player in Flutter too. iOS is still my main work.', app: 'dotsignage' },
  { w: ['test', 'quality', 'leak', 'performance', 'instruments', 'crash'], a: 'I write unit and UI tests with XCTest and use Instruments to find memory leaks. The Tangram tests solve every puzzle in the game.', app: 'tangram' },
  { w: ['architecture', 'mvvm', 'pattern', 'structure', 'clean'], a: 'Mostly MVVM, with dependency injection and repositories, so the logic can be tested without the screens. FitPlan AI is a small, readable example.', app: 'fitplan-ai' },
  { w: ['release', 'app store', 'live apps', 'apps live', 'testflight', 'shipped', 'publish'], a: 'Five restaurant brands from one codebase are live, along with Klikster and Beast Speaks. I handle builds, TestFlight and App Store releases myself.', app: 'bagel-market' },
  { w: ['team', 'review', 'lead', 'mentor'], a: 'At Unusedbrain Studio I reviewed pull requests for the other iOS developers. At Zorior I own the ordering app from architecture to release.' },
  { w: ['video', 'chat', 'realtime', 'real-time', 'socket', 'streaming'], a: 'Yes. Klikster has live video and chat with Agora, and Myr.ai and DotSignage update live through Socket.IO.', app: 'klikster' },
  { w: ['map', 'maps', 'location', 'gps'], a: 'Yes. I have used MapLibre for delivery addresses, Google Maps for freight tracking and MapKit for finding local services.', app: 'desh-parivahan' },
  { w: ['game', 'puzzle', 'animation'], a: 'Tangram is a SwiftUI game with 132 puzzles, drag gestures and snapping pieces.', app: 'tangram' },
  { w: ['mac', 'macos', 'desktop'], a: 'Yes. Hand Mouse is a Mac app in SwiftUI, and the DotSignage player runs on desktop.', app: 'hand-mouse' },
  { w: ['swiftui', 'uikit', 'swift', 'objective'], a: 'I work in both. My personal projects and the first Swift version of Bagel Market are SwiftUI, and most of my client apps are UIKit. I have also moved an Objective-C app to Swift.', app: 'fitplan-ai' },
  { w: ['code', 'github', 'source', 'repo'], a: 'Four of my own projects are public: FitPlan AI, Personalised Librarian, Hand Mouse and Tangram.', url: ['Open GitHub', links.github] },
  { w: ['certificate', 'course', 'education', 'degree', 'study', 'college'], a: 'I have a diploma in Computer Engineering, the Meta iOS Developer certificate, and a machine learning course from DeepLearning.AI and Stanford.', url: ['See the certificates', '#certificates'] },
  { w: ['where', 'based', 'city', 'country', 'live in'], a: 'I am based in Ahmedabad, India.' },
  { w: ['experience', 'years', 'long', 'work', 'job', 'company'], a: 'More than 6 years of iOS. I have been at Zorior Technologies since August 2022, and was at Unusedbrain Studio for two years before that.', url: ['See my experience', '#experience'] }
];
export const chips = ['Have you added payments?', 'Do you work with AI?', 'What was the hardest?', 'Do you write tests?'];
