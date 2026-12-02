









/* =========================================
   CIVICVOICE - COMPLETE JAVASCRIPT
   Works with the supplied index.html
   Storage: localStorage
========================================= */


/* ---------- 1. TRANSLATIONS ---------- */

const translations = {
en: {
navHome: "Home", navAbout: "About", navCategories: "Categories",
navIssues: "Issues", navMap: "Heat Map", navReport: "Report an Issue +",
navLogin: "Login",

heroTag: "SMART CIVIC PLATFORM",
heroTitle: "Report Civic Issues. Get Solutions.",
heroSubtitle: "Your Voice Can Make a Difference.",
heroDescription: "Report civic problems, raise your concerns, and help build a safer, cleaner and better community.",
heroReport: "Report an Issue", heroExplore: "Explore Categories",
heroCardTitle: "A Better City Starts Here",
heroCardText: "One report can help make your community better.",
trust1: "✓ Easy Reporting", trust2: "✓ Community Support",
trust3: "✓ Issue Tracking", communityFirst: "● Community First",

totalReportsLabel: "Total Reports", resolved: "Resolved Issues",
progress: "In Progress", pending: "Pending Reports",

aboutTag: "ABOUT CIVICVOICE",
aboutTitle: "Making Communities Safer and Better",
aboutText: "CivicVoice is a community platform where citizens can report local problems, share concerns and follow the progress of their complaints.",
feature1Title: "Easy Reporting",
feature1Text: "Report community problems in a few simple steps.",
feature2Title: "Location Based Reports",
feature2Text: "Identify the area where a problem exists.",
feature3Title: "Complaint Tracking",
feature3Text: "Follow the progress of your submitted reports.",
feature4Title: "Community Support",
feature4Text: "Help bring attention to important local issues.",

categoryTag: "REPORT ANY PROBLEM",
categoryTitle: "What Issue Are You Facing?",
categoryText: "Choose a category to report your community problem.",
catWomen: "Women Safety", catWomenText: "Harassment and safety concerns",
catPolice: "Police & Security", catPoliceText: "Theft and security complaints",
catCyber: "Cyber Crime", catCyberText: "Online fraud and cyber harassment",
catWater: "Water & Sanitation", catWaterText: "Water shortage and drainage",
catRoads: "Roads & Transport", catRoadsText: "Damaged roads and traffic",
catElectricity: "Electricity", catElectricityText: "Power outages and faults",
catLights: "Street Lights", catLightsText: "Broken or missing lights",
catEnvironment: "Environment", catEnvironmentText: "Pollution and garbage",
catOther: "Other Issues", catOtherText: "Report any other problem",

howTag: "SIMPLE PROCESS", howTitle: "How CivicVoice Works",
howText: "Report, review and track your community complaints.",
step1Title: "Report a Problem",
step1Text: "Submit your issue with details and location.",
step2Title: "Review the Report",
step2Text: "The report is reviewed by the responsible team.",
step3Title: "Track Progress",
step3Text: "Check the complaint status and updates.",

reportTag: "YOUR VOICE MATTERS",
reportTitle: "Report a Civic Issue",
reportText: "Tell us about the problem in your area.",
labelTitle: "Issue Title", labelCategory: "Issue Category",
selectCategory: "Select Category", labelDescription: "Description",
labelLocation: "Location / Area",
privacyNote: "Please do not include sensitive personal information in your public complaint.",
submitReport: "Submit Report",

recentTag: "COMMUNITY REPORTS",
recentTitle: "Recent Reported Issues",
recentText: "Explore the issues submitted by your community.",
noIssues: "No reports submitted yet.",

trackingTag: "TRACK YOUR COMPLAINT",
trackingTitle: "Check Complaint Status",
trackingText: "Follow the progress of your submitted civic complaint.",
trackingPlaceholder: "Enter your Complaint ID",
trackButton: "Track Complaint",

mapTag: "EXPLORE YOUR CITY",
mapTitle: "Community Issue Heat Map",
mapText: "Explore reported civic problems across different locations.",
allIssues: "All Issues", allCategories: "All Categories",
pendingStatus: "Pending", progressStatus: "In Progress",
resolvedStatus: "Resolved", mapEmpty: "No reports match these filters.",
mapHint: "Reports submitted by the community will appear here.",

accountTag: "YOUR CIVIC ACCOUNT",
accountTitle: "Join the CivicVoice Community",
accountText: "Create an account to manage and follow your reports.",
login: "Login", createAccount: "Create Account",
welcomeBack: "Welcome Back",
loginText: "Login to your CivicVoice account.",
email: "Email Address", password: "Password",
enterEmail: "Enter your email", enterPassword: "Enter your password",
noAccount: "Don't have an account?",

signupTitle: "Create Your Account",
signupText: "Join CivicVoice and report community problems.",
fullName: "Full Name", phone: "Phone Number",
enterName: "Enter your full name", enterPhone: "Enter phone number",
createPassword: "Create password", confirmPassword: "Confirm password",
alreadyAccount: "Already have an account?",

adminTag: "ADMINISTRATION", adminTitle: "Admin Dashboard",
adminText: "Manage and monitor all submitted civic complaints.",
manageComplaints: "Manage Complaints",
adminTotalLabel: "Total Reports", adminPendingLabel: "Pending",
adminProgressLabel: "In Progress", adminResolvedLabel: "Resolved",
complaintID: "Complaint ID", title: "Title", category: "Category",
location: "Location", date: "Date", status: "Status",
noAdminReports: "No reports available.", updateStatus: "Update Status",

footerText: "Report Civic Issues. Get Solutions.",
footerHome: "Home", footerAbout: "About",
footerCategories: "Categories", footerReport: "Report Issue",
footerMap: "Heat Map",

enterAll: "Please complete all fields.",
reportSuccess: "Your report has been submitted. Complaint ID: ",
enterTracking: "Please enter your Complaint ID.",
complaintFound: "Complaint found!",
complaintNotFound: "No complaint found with this ID.",
enterLogin: "Please enter your email and password.",
loginSuccess: "Login successful. Welcome!",
invalidLogin: "Invalid email or password.",
signupSuccess: "Your account has been created successfully. You can now login.",
emailExists: "An account with this email already exists.",
passwordMismatch: "Passwords do not match.",
passwordShort: "Password must be at least 6 characters.",
fillSignup: "Please complete all signup fields.",
statusUpdated: "Complaint status updated.",

loginTag: "MEMBER LOGIN", signupTag: "BECOME A MEMBER",
adminTableText: "Review submitted reports and update their status.",
confirmPasswordLabel: "Confirm Password", copyright: "© 2026 CivicVoice. All Rights Reserved.",
emailLabel: "Email Address", filterAllCategories: "All Categories", filterAllStatus: "All Issues",
logout: "Logout", mapEmptyText: "Submitted reports will appear here.",
mapEmptyTitle: "Your Community Report Map", mapPanelText: "Filter reports by their current status and category.",
mapPanelTitle: "Community Reports Overview", nameLabel: "Full Name", passwordLabel: "Password",
phoneLabel: "Phone Number", statusPending: "Pending", statusProgress: "In Progress", statusResolved: "Resolved",
tableCategory: "Category", tableDate: "Date", tableId: "Complaint ID", tableLocation: "Location",
tableStatus: "Status", tableTitle: "Title",

accountDemo: "Demo account created on this device."
},

ur: {
navHome: "ہوم", navAbout: "تعارف", navCategories: "اقسام",
navIssues: "رپورٹس", navMap: "مسائل کا نقشہ",
navReport: "مسئلہ رپورٹ کریں +", navLogin: "لاگ اِن",

heroTag: "اسمارٹ شہری پلیٹ فارم",
heroTitle: "شہری مسائل رپورٹ کریں، حل حاصل کریں۔",
heroSubtitle: "آپ کی آواز تبدیلی لا سکتی ہے۔",
heroDescription: "اپنے علاقے کے مسائل رپورٹ کریں اور ایک محفوظ، صاف اور بہتر معاشرے کی تعمیر میں مدد کریں۔",
heroReport: "مسئلہ رپورٹ کریں", heroExplore: "مسائل کی اقسام دیکھیں",
heroCardTitle: "بہتر شہر کا آغاز یہاں سے",
heroCardText: "آپ کی ایک رپورٹ آپ کے علاقے کو بہتر بنا سکتی ہے۔",
trust1: "✓ آسان رپورٹنگ", trust2: "✓ عوامی تعاون",
trust3: "✓ شکایت کی نگرانی", communityFirst: "● عوام پہلے",

totalReportsLabel: "کل رپورٹس", resolved: "حل شدہ مسائل",
progress: "زیرِ کارروائی", pending: "زیرِ التواء رپورٹس",

aboutTag: "CIVICVOICE کا تعارف",
aboutTitle: "محفوظ اور بہتر معاشرے کی تعمیر",
aboutText: "CivicVoice ایک ایسا پلیٹ فارم ہے جہاں شہری اپنے علاقے کے مسائل رپورٹ کر سکتے ہیں اور اپنی شکایات کی پیش رفت دیکھ سکتے ہیں۔",
feature1Title: "آسان رپورٹنگ",
feature1Text: "چند آسان مراحل میں اپنے مسائل رپورٹ کریں۔",
feature2Title: "مقام کے ساتھ رپورٹ",
feature2Text: "مسئلے کے مقام کی نشاندہی کریں۔",
feature3Title: "شکایت کی نگرانی",
feature3Text: "اپنی جمع کروائی گئی رپورٹ کی پیش رفت دیکھیں۔",
feature4Title: "عوامی تعاون",
feature4Text: "اہم مقامی مسائل کو سامنے لانے میں مدد کریں۔",

categoryTag: "کوئی بھی مسئلہ رپورٹ کریں",
categoryTitle: "آپ کو کس مسئلے کا سامنا ہے؟",
categoryText: "اپنے مسئلے کی رپورٹ کرنے کے لیے ایک قسم منتخب کریں۔",
catWomen: "خواتین کی حفاظت", catWomenText: "ہراسانی اور تحفظ کے مسائل",
catPolice: "پولیس اور سیکیورٹی", catPoliceText: "چوری اور سیکیورٹی کی شکایات",
catCyber: "سائبر کرائم", catCyberText: "آن لائن فراڈ اور ہراسانی",
catWater: "پانی اور صفائی", catWaterText: "پانی کی کمی اور نکاسی آب",
catRoads: "سڑکیں اور ٹرانسپورٹ", catRoadsText: "خراب سڑکیں اور ٹریفک",
catElectricity: "بجلی", catElectricityText: "بجلی کی بندش اور خرابیاں",
catLights: "اسٹریٹ لائٹس", catLightsText: "خراب یا غائب لائٹس",
catEnvironment: "ماحولیات", catEnvironmentText: "آلودگی اور کچرا",
catOther: "دیگر مسائل", catOtherText: "کوئی دوسرا مسئلہ رپورٹ کریں",

howTag: "آسان طریقہ کار", howTitle: "CivicVoice کیسے کام کرتا ہے؟",
howText: "اپنی شکایت رپورٹ کریں اور اس کی پیش رفت دیکھیں۔",
step1Title: "مسئلہ رپورٹ کریں",
step1Text: "اپنے مسئلے کی تفصیل اور مقام درج کریں۔",
step2Title: "رپورٹ کا جائزہ",
step2Text: "متعلقہ ٹیم رپورٹ کا جائزہ لے گی۔",
step3Title: "پیش رفت دیکھیں",
step3Text: "اپنی شکایت کا اسٹیٹس اور اپڈیٹس چیک کریں۔",

reportTag: "آپ کی آواز اہم ہے",
reportTitle: "شہری مسئلہ رپورٹ کریں",
reportText: "اپنے علاقے کے مسئلے کے بارے میں بتائیں۔",
labelTitle: "مسئلے کا عنوان", labelCategory: "مسئلے کی قسم",
selectCategory: "قسم منتخب کریں", labelDescription: "مسئلے کی تفصیل",
labelLocation: "مقام / علاقہ",
privacyNote: "اپنی عوامی شکایت میں ذاتی اور حساس معلومات شامل نہ کریں۔",
submitReport: "رپورٹ جمع کروائیں",

recentTag: "عوامی رپورٹس", recentTitle: "حالیہ رپورٹ شدہ مسائل",
recentText: "اپنے علاقے کی جمع کروائی گئی رپورٹس دیکھیں۔",
noIssues: "ابھی تک کوئی رپورٹ جمع نہیں کروائی گئی۔",

trackingTag: "اپنی شکایت کی نگرانی کریں",
trackingTitle: "شکایت کا اسٹیٹس چیک کریں",
trackingText: "اپنی جمع کروائی گئی شکایت کی پیش رفت دیکھیں۔",
trackingPlaceholder: "شکایت کی آئی ڈی درج کریں",
trackButton: "شکایت چیک کریں",

mapTag: "اپنا شہر دیکھیں", mapTitle: "شہری مسائل کا نقشہ",
mapText: "مختلف علاقوں میں رپورٹ ہونے والے مسائل دیکھیں۔",
allIssues: "تمام مسائل", allCategories: "تمام اقسام",
pendingStatus: "زیرِ التواء", progressStatus: "زیرِ کارروائی",
resolvedStatus: "حل شدہ", mapEmpty: "ان فلٹرز کے مطابق کوئی رپورٹ نہیں ملی۔",
mapHint: "عوام کی جمع کروائی گئی رپورٹس یہاں نظر آئیں گی۔",

accountTag: "آپ کا شہری اکاؤنٹ",
accountTitle: "CivicVoice کمیونٹی میں شامل ہوں",
accountText: "اپنی رپورٹس کو منظم کرنے اور ان کی پیش رفت دیکھنے کے لیے اکاؤنٹ بنائیں۔",
login: "لاگ اِن", createAccount: "اکاؤنٹ بنائیں",
welcomeBack: "خوش آمدید",
loginText: "اپنے CivicVoice اکاؤنٹ میں لاگ اِن کریں۔",
email: "ای میل ایڈریس", password: "پاس ورڈ",
enterEmail: "اپنی ای میل درج کریں", enterPassword: "اپنا پاس ورڈ درج کریں",
noAccount: "کیا آپ کا اکاؤنٹ نہیں ہے؟",

signupTitle: "اپنا اکاؤنٹ بنائیں",
signupText: "CivicVoice میں شامل ہوں اور اپنے علاقے کے مسائل رپورٹ کریں۔",
fullName: "پورا نام", phone: "فون نمبر",
enterName: "اپنا پورا نام درج کریں", enterPhone: "فون نمبر درج کریں",
createPassword: "پاس ورڈ بنائیں", confirmPassword: "پاس ورڈ کی تصدیق کریں",
alreadyAccount: "کیا آپ کا پہلے سے اکاؤنٹ ہے؟",

adminTag: "انتظامیہ", adminTitle: "ایڈمن ڈیش بورڈ",
adminText: "تمام جمع کروائی گئی شہری شکایات کا جائزہ لیں اور انہیں منظم کریں۔",
manageComplaints: "شکایات کا انتظام",
adminTotalLabel: "کل رپورٹس", adminPendingLabel: "زیرِ التواء",
adminProgressLabel: "زیرِ کارروائی", adminResolvedLabel: "حل شدہ",
complaintID: "شکایت آئی ڈی", title: "عنوان", category: "قسم",
location: "مقام", date: "تاریخ", status: "اسٹیٹس",
noAdminReports: "ابھی کوئی رپورٹ موجود نہیں۔",
updateStatus: "اسٹیٹس تبدیل کریں",

footerText: "شہری مسائل رپورٹ کریں، حل حاصل کریں۔",
footerHome: "ہوم", footerAbout: "تعارف",
footerCategories: "اقسام", footerReport: "مسئلہ رپورٹ کریں",
footerMap: "مسائل کا نقشہ",

enterAll: "براہ کرم تمام خانے مکمل کریں۔",
reportSuccess: "آپ کی رپورٹ جمع ہو گئی ہے۔ شکایت آئی ڈی: ",
enterTracking: "براہ کرم شکایت کی آئی ڈی درج کریں۔",
complaintFound: "شکایت مل گئی!",
complaintNotFound: "اس آئی ڈی کے ساتھ کوئی شکایت نہیں ملی۔",
enterLogin: "براہ کرم ای میل اور پاس ورڈ درج کریں۔",
loginSuccess: "آپ کامیابی سے لاگ اِن ہو گئے ہیں۔",
invalidLogin: "ای میل یا پاس ورڈ درست نہیں۔",
signupSuccess: "آپ کا اکاؤنٹ کامیابی سے بن گیا ہے۔ اب آپ لاگ اِن کر سکتے ہیں۔",
emailExists: "اس ای میل کے ساتھ پہلے سے اکاؤنٹ موجود ہے۔",
passwordMismatch: "دونوں پاس ورڈ ایک جیسے نہیں ہیں۔",
passwordShort: "پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے۔",
fillSignup: "براہ کرم رجسٹریشن کے تمام خانے مکمل کریں۔",
statusUpdated: "شکایت کا اسٹیٹس تبدیل ہو گیا ہے۔",

loginTag: "ممبر لاگ اِن", signupTag: "رکن بنیں",
adminTableText: "جمع کروائی گئی رپورٹس کا جائزہ لیں اور ان کا اسٹیٹس تبدیل کریں۔",
confirmPasswordLabel: "پاس ورڈ کی تصدیق کریں", copyright: "© 2026 CivicVoice۔ جملہ حقوق محفوظ ہیں۔",
emailLabel: "ای میل ایڈریس", filterAllCategories: "تمام اقسام", filterAllStatus: "تمام مسائل",
logout: "لاگ آؤٹ", mapEmptyText: "جمع کروائی گئی رپورٹس یہاں نظر آئیں گی۔",
mapEmptyTitle: "آپ کی کمیونٹی کی رپورٹس کا نقشہ", mapPanelText: "رپورٹس کو موجودہ اسٹیٹس اور قسم کے مطابق فلٹر کریں۔",
mapPanelTitle: "کمیونٹی رپورٹس کا جائزہ", nameLabel: "پورا نام", passwordLabel: "پاس ورڈ",
phoneLabel: "فون نمبر", statusPending: "زیرِ التواء", statusProgress: "زیرِ کارروائی", statusResolved: "حل شدہ",
tableCategory: "قسم", tableDate: "تاریخ", tableId: "شکایت آئی ڈی", tableLocation: "مقام",
tableStatus: "اسٹیٹس", tableTitle: "عنوان",

accountDemo: "ڈیمو اکاؤنٹ اس ڈیوائس پر بنایا گیا ہے۔"
},

pa: {
navHome: "گھر", navAbout: "تعارف", navCategories: "اقسام",
navIssues: "رپورٹس", navMap: "مسائل دا نقشہ",
navReport: "مسئلہ رپورٹ کرو +", navLogin: "لاگ اِن",

heroTag: "سمارٹ شہری پلیٹ فارم",
heroTitle: "شہری مسئلہ رپورٹ کرو تے حل حاصل کرو۔",
heroSubtitle: "تہاڈی آواز تبدیلی لے آ سکدی اے۔",
heroDescription: "اپنے علاقے دے مسائل رپورٹ کرو تے اک محفوظ، صاف ستھرے تے بہتر معاشرے دی تعمیر وچ مدد کرو۔",
heroReport: "مسئلہ رپورٹ کرو", heroExplore: "مسائل دیاں اقسام ویکھو",
heroCardTitle: "بہتر شہر دا آغاز ایتھوں",
heroCardText: "تہاڈی اک رپورٹ تہاڈے علاقے نوں بہتر بنا سکدی اے۔",
trust1: "✓ آسان رپورٹنگ", trust2: "✓ عوامی تعاون",
trust3: "✓ شکایت دی نگرانی", communityFirst: "● عوام پہلے",

totalReportsLabel: "کل رپورٹس", resolved: "حل شدہ مسائل",
progress: "جاری کارروائی", pending: "زیرِ التواء رپورٹس",

aboutTag: "CIVICVOICE دا تعارف",
aboutTitle: "محفوظ تے بہتر معاشرے دی تعمیر",
aboutText: "CivicVoice اک ایسا پلیٹ فارم اے جتھے شہری اپنے علاقے دے مسائل رپورٹ کر سکدے نیں تے اپنی شکایات دی پیش رفت ویکھ سکدے نیں۔",
feature1Title: "آسان رپورٹنگ",
feature1Text: "چند آسان مرحلاں وچ اپنے مسائل رپورٹ کرو۔",
feature2Title: "مقام دے نال رپورٹ",
feature2Text: "مسئلے دی جگہ دی نشاندہی کرو۔",
feature3Title: "شکایت دی نگرانی",
feature3Text: "اپنی جمع کروائی گئی رپورٹ دی پیش رفت ویکھو۔",
feature4Title: "عوامی تعاون",
feature4Text: "اہم مقامی مسائل سامنے لیاؤن وچ مدد کرو۔",

categoryTag: "کوئی وی مسئلہ رپورٹ کرو",
categoryTitle: "تہانوں کیہڑا مسئلہ درپیش اے؟",
categoryText: "اپنا مسئلہ رپورٹ کرن لئی اک قسم منتخب کرو۔",
catWomen: "خواتین دی حفاظت", catWomenText: "ہراسانی تے تحفظ دے مسائل",
catPolice: "پولیس تے سیکیورٹی", catPoliceText: "چوری تے سیکیورٹی دیاں شکایتاں",
catCyber: "سائبر کرائم", catCyberText: "آن لائن فراڈ تے ہراسانی",
catWater: "پانی تے صفائی", catWaterText: "پانی دی کمی تے نکاسی آب",
catRoads: "سڑکاں تے ٹرانسپورٹ", catRoadsText: "خراب سڑکاں تے ٹریفک",
catElectricity: "بجلی", catElectricityText: "بجلی دی بندش تے خرابیاں",
catLights: "اسٹریٹ لائٹس", catLightsText: "خراب یا غائب لائٹس",
catEnvironment: "ماحولیات", catEnvironmentText: "آلودگی تے کچرا",
catOther: "ہور مسائل", catOtherText: "کوئی ہور مسئلہ رپورٹ کرو",

howTag: "آسان طریقہ", howTitle: "CivicVoice کِویں کم کردا اے؟",
howText: "اپنی شکایت رپورٹ کرو تے پیش رفت ویکھو۔",
step1Title: "مسئلہ رپورٹ کرو",
step1Text: "اپنے مسئلے دی تفصیل تے مقام درج کرو۔",
step2Title: "رپورٹ دا جائزہ",
step2Text: "متعلقہ ٹیم رپورٹ دا جائزہ لے گی۔",
step3Title: "پیش رفت ویکھو",
step3Text: "اپنی شکایت دا اسٹیٹس تے اپڈیٹس چیک کرو۔",

reportTag: "تہاڈی آواز اہم اے",
reportTitle: "شہری مسئلہ رپورٹ کرو",
reportText: "اپنے علاقے دے مسئلے بارے دسو۔",
labelTitle: "مسئلے دا عنوان", labelCategory: "مسئلے دی قسم",
selectCategory: "قسم منتخب کرو", labelDescription: "مسئلے دی تفصیل",
labelLocation: "مقام / علاقہ",
privacyNote: "اپنی عوامی شکایت وچ ذاتی تے حساس معلومات شامل نہ کرو۔",
submitReport: "رپورٹ جمع کرواؤ",

recentTag: "عوامی رپورٹس", recentTitle: "حال ہی وچ رپورٹ کیتے گئے مسائل",
recentText: "اپنے علاقے دیاں جمع کروائیاں رپورٹس ویکھو۔",
noIssues: "ہن تک کوئی رپورٹ جمع نہیں کروائی گئی۔",

trackingTag: "اپنی شکایت دی نگرانی کرو",
trackingTitle: "شکایت دا اسٹیٹس چیک کرو",
trackingText: "اپنی جمع کروائی گئی شکایت دی پیش رفت ویکھو۔",
trackingPlaceholder: "شکایت دی آئی ڈی درج کرو",
trackButton: "شکایت چیک کرو",

mapTag: "اپنا شہر ویکھو", mapTitle: "شہری مسائل دا نقشہ",
mapText: "وکھ وکھ علاقیاں وچ رپورٹ ہوئے مسائل ویکھو۔",
allIssues: "سارے مسائل", allCategories: "ساریاں اقسام",
pendingStatus: "زیرِ التواء", progressStatus: "جاری کارروائی",
resolvedStatus: "حل شدہ", mapEmpty: "ایہناں فلٹرز مطابق کوئی رپورٹ نہیں ملی۔",
mapHint: "لوکاں دیاں جمع کروائیاں رپورٹس ایتھے نظر آون گیاں۔",

accountTag: "تہاڈا شہری اکاؤنٹ",
accountTitle: "CivicVoice کمیونٹی وچ شامل ہوؤ",
accountText: "اپنیاں رپورٹس سنبھالن تے پیش رفت ویکھن لئی اکاؤنٹ بناؤ۔",
login: "لاگ اِن", createAccount: "اکاؤنٹ بناؤ",
welcomeBack: "جی آیاں نوں",
loginText: "اپنے CivicVoice اکاؤنٹ وچ لاگ اِن کرو۔",
email: "ای میل ایڈریس", password: "پاس ورڈ",
enterEmail: "اپنی ای میل درج کرو", enterPassword: "اپنا پاس ورڈ درج کرو",
noAccount: "تہاڈا اکاؤنٹ نہیں؟",

signupTitle: "اپنا اکاؤنٹ بناؤ",
signupText: "CivicVoice وچ شامل ہوؤ تے اپنے علاقے دے مسائل رپورٹ کرو۔",
fullName: "پورا ناں", phone: "فون نمبر",
enterName: "اپنا پورا ناں درج کرو", enterPhone: "فون نمبر درج کرو",
createPassword: "پاس ورڈ بناؤ", confirmPassword: "پاس ورڈ دی تصدیق کرو",
alreadyAccount: "پہلاں توہاڈا اکاؤنٹ اے؟",

adminTag: "انتظامیہ", adminTitle: "ایڈمن ڈیش بورڈ",
adminText: "تمام جمع کروائیاں شہری شکایتاں دا جائزہ لو تے انتظام کرو۔",
manageComplaints: "شکایتاں دا انتظام",
adminTotalLabel: "کل رپورٹس", adminPendingLabel: "زیرِ التواء",
adminProgressLabel: "جاری کارروائی", adminResolvedLabel: "حل شدہ",
complaintID: "شکایت آئی ڈی", title: "عنوان", category: "قسم",
location: "مقام", date: "تاریخ", status: "اسٹیٹس",
noAdminReports: "ہن تک کوئی رپورٹ موجود نہیں۔",
updateStatus: "اسٹیٹس تبدیل کرو",

footerText: "شہری مسائل رپورٹ کرو، حل حاصل کرو۔",
footerHome: "گھر", footerAbout: "تعارف",
footerCategories: "اقسام", footerReport: "مسئلہ رپورٹ کرو",
footerMap: "مسائل دا نقشہ",

enterAll: "مہربانی کرکے سارے خانے مکمل کرو۔",
reportSuccess: "تہاڈی رپورٹ جمع ہو گئی اے۔ شکایت آئی ڈی: ",
enterTracking: "مہربانی کرکے شکایت دی آئی ڈی درج کرو۔",
complaintFound: "شکایت مل گئی اے!",
complaintNotFound: "ایس آئی ڈی نال کوئی شکایت نہیں ملی۔",
enterLogin: "مہربانی کرکے ای میل تے پاس ورڈ درج کرو۔",
loginSuccess: "تسی کامیابی نال لاگ اِن ہو گئے او۔",
invalidLogin: "ای میل یا پاس ورڈ درست نہیں۔",
signupSuccess: "تہاڈا اکاؤنٹ بن گیا اے۔ ہن تسی لاگ اِن کر سکدے او۔",
emailExists: "ایس ای میل نال پہلاں اکاؤنٹ موجود اے۔",
passwordMismatch: "دونوں پاس ورڈ اک ورگے نہیں۔",
passwordShort: "پاس ورڈ گھٹ توں گھٹ 6 حروف دا ہونا چاہیدا اے۔",
fillSignup: "مہربانی کرکے رجسٹریشن دے سارے خانے مکمل کرو۔",
statusUpdated: "شکایت دا اسٹیٹس تبدیل ہو گیا اے۔",

loginTag: "ممبر لاگ اِن", signupTag: "رکن بنو",
adminTableText: "جمع کروائیاں رپورٹس دا جائزہ لو تے اوہناں دا اسٹیٹس بدلو۔",
confirmPasswordLabel: "پاس ورڈ دی تصدیق کرو", copyright: "© 2026 CivicVoice۔ سارے حقوق محفوظ نیں۔",
emailLabel: "ای میل ایڈریس", filterAllCategories: "ساریاں اقسام", filterAllStatus: "سارے مسائل",
logout: "لاگ آؤٹ", mapEmptyText: "جمع کروائیاں رپورٹس ایتھے نظر آون گیاں۔",
mapEmptyTitle: "تہاڈی کمیونٹی دیاں رپورٹس دا نقشہ", mapPanelText: "رپورٹس نوں موجودہ اسٹیٹس تے قسم دے مطابق فلٹر کرو۔",
mapPanelTitle: "کمیونٹی رپورٹس دا جائزہ", nameLabel: "پورا ناں", passwordLabel: "پاس ورڈ",
phoneLabel: "فون نمبر", statusPending: "زیرِ التواء", statusProgress: "جاری کارروائی", statusResolved: "حل شدہ",
tableCategory: "قسم", tableDate: "تاریخ", tableId: "شکایت آئی ڈی", tableLocation: "مقام",
tableStatus: "اسٹیٹس", tableTitle: "عنوان",

accountDemo: "ڈیمو اکاؤنٹ ایس ڈیوائس تے بنایا گیا اے۔"
}
};

/* ---------- 2. CONSTANTS AND HELPERS ---------- */

const CATEGORY_VALUES = [
"Women Safety",
"Police & Security",
"Cyber Crime",
"Water & Sanitation",
"Roads & Transport",
"Electricity",
"Street Lights",
"Environment",
"Other Issues"
];

const CATEGORY_KEYS = [
"catWomen", "catPolice", "catCyber", "catWater", "catRoads",
"catElectricity", "catLights", "catEnvironment", "catOther"
];

const STATUS_VALUES = ["Pending", "In Progress", "Resolved"];

let currentLanguage = "en";
let issues = [];

const $ = id => document.getElementById(id);
const t = key => translations[currentLanguage][key] || translations.en[key] || key;

function safeRead(key, fallback = []) {
try {
const value = JSON.parse(localStorage.getItem(key));
return value === null ? fallback : value;
} catch (error) {
return fallback;
}
}

function safeSave(key, value) {
try {
localStorage.setItem(key, JSON.stringify(value));
return true;
} catch (error) {
console.error("Could not save data:", error);
return false;
}
}

function setText(selector, key) {
const element = document.querySelector(selector);
if (element) element.textContent = t(key);
}

function setPlaceholder(id, key) {
const element = $(id);
if (element) element.placeholder = t(key);
}

function showFormMessage(id, message, success = true) {
const element = $(id);
if (!element) return;
element.textContent = message;
element.style.color = success ? "#087d75" : "#c0392b";
}

/* ---------- 3. LOAD AND SAVE REPORTS ---------- */

function loadIssues() {
const saved = safeRead("civicWatchIssues", []);
issues = Array.isArray(saved) ? saved : [];

// Keep older saved reports compatible with the current version.
issues = issues.map(issue => ({
id: issue.id || ("CW-" + Date.now().toString().slice(-8)),
title: issue.title || "",
category: issue.category || "Other Issues",
description: issue.description || "",
location: issue.location || "",
status: STATUS_VALUES.includes(issue.status) ? issue.status : "Pending",
date: issue.date || ""
}));
}

function saveIssues() {
safeSave("civicWatchIssues", issues);
}

/* ---------- 4. CATEGORY AND STATUS LABELS ---------- */

function getCategoryLabel(category) {
const index = CATEGORY_VALUES.indexOf(category);
return index >= 0 ? t(CATEGORY_KEYS[index]) : category;
}

function getStatusLabel(status) {
if (status === "Pending") return t("pendingStatus");
if (status === "In Progress") return t("progressStatus");
if (status === "Resolved") return t("resolvedStatus");
return status;
}

/* ---------- 5. LANGUAGE CHANGE ---------- */

function changeLanguage(language) {
if (!translations[language]) language = "en";

currentLanguage = language;

try {
localStorage.setItem("civicWatchLanguage", language);
} catch (error) {
console.warn("Language preference could not be saved.", error);
}

document.documentElement.lang = language;
document.documentElement.dir =
(language === "ur" || language === "pa") ? "rtl" : "ltr";

const languageSelect = $("languageSelect");
if (languageSelect) languageSelect.value = language;

// Translate all elements already marked in the HTML.
document.querySelectorAll("[data-i18n]").forEach(element => {
const key = element.getAttribute("data-i18n");
if (translations[language][key]) {
element.textContent = t(key);
}
});

// Translate elements in the lower sections that do not have data-i18n.
const textMap = {
".hero-trust span:nth-child(1)": "trust1",
".hero-trust span:nth-child(2)": "trust2",
".hero-trust span:nth-child(3)": "trust3",
".card-bottom span:nth-child(2)": "communityFirst",

"#tracking .section-heading .tag": "trackingTag",
"#tracking .section-heading h2": "trackingTitle",
"#tracking .section-heading p": "trackingText",

"#map .section-heading .tag": "mapTag",
"#map .section-heading h2": "mapTitle",
"#map .section-heading p": "mapText",

"#account .section-heading .tag": "accountTag",
"#account .section-heading h2": "accountTitle",
"#account .section-heading p": "accountText",

"#login .section-heading h2": "welcomeBack",
"#login .section-heading p": "loginText",

"#signup .section-heading h2": "signupTitle",
"#signup .section-heading p": "signupText",

"#admin .section-heading .tag": "adminTag",
"#admin .section-heading h2": "adminTitle",
"#admin .section-heading p": "adminText",

".admin-table-container h3": "manageComplaints",

".admin-stats .stat-card:nth-child(1) p": "adminTotalLabel",
".admin-stats .stat-card:nth-child(2) p": "adminPendingLabel",
".admin-stats .stat-card:nth-child(3) p": "adminProgressLabel",
".admin-stats .stat-card:nth-child(4) p": "adminResolvedLabel",

"#login .account-form label:nth-of-type(1)": "email",
"#login .account-form label:nth-of-type(2)": "password",
"#signup .account-form label:nth-of-type(1)": "fullName",
"#signup .account-form label:nth-of-type(2)": "email",
"#signup .account-form label:nth-of-type(3)": "phone",
"#signup .account-form label:nth-of-type(4)": "password",
"#signup .account-form label:nth-of-type(5)": "confirmPassword",

"#login .account-form button": "login",
"#signup .account-form button": "createAccount"
};

const loginParagraph = document.querySelector("#login .account-form > p:last-child");
const signupParagraph = document.querySelector("#signup .account-form > p:last-child");

if (loginParagraph && loginParagraph.firstChild) {
    loginParagraph.firstChild.textContent = t("noAccount") + " ";
}

if (signupParagraph && signupParagraph.firstChild) {
    signupParagraph.firstChild.textContent = t("alreadyAccount") + " ";
}

Object.entries(textMap).forEach(([selector, key]) => {
setText(selector, key);
});

// Translate the links inside the login and signup forms.
const loginLink = document.querySelector('#login .account-form a');
const signupLink = document.querySelector('#signup .account-form a');
if (loginLink) loginLink.textContent = t("createAccount");
if (signupLink) signupLink.textContent = t("login");

// Translate account action buttons.
const accountButtons = document.querySelectorAll(".account-actions a");
if (accountButtons[0]) accountButtons[0].textContent = t("login");
if (accountButtons[1]) accountButtons[1].textContent = t("createAccount");

// Translate navigation login link.
const navLogin = document.querySelector(".login-btn");
if (navLogin) navLogin.textContent = t("navLogin");

// Translate footer links.
const footerLinks = document.querySelectorAll(".footer-links a");
const footerKeys = [
"footerHome", "footerAbout", "footerCategories",
"footerReport", "footerMap"
];
footerLinks.forEach((link, index) => {
if (footerKeys[index]) link.textContent = t(footerKeys[index]);
});

// Translate placeholders.
setPlaceholder("issueTitle", "enterName");
setPlaceholder("issueDescription", "labelDescription");
setPlaceholder("issueLocation", "labelLocation");
setPlaceholder("trackingId", "trackingPlaceholder");
setPlaceholder("loginEmail", "enterEmail");
setPlaceholder("loginPassword", "enterPassword");
setPlaceholder("signupName", "enterName");
setPlaceholder("signupEmail", "enterEmail");
setPlaceholder("signupPhone", "enterPhone");
setPlaceholder("signupPassword", "createPassword");
setPlaceholder("confirmPassword", "confirmPassword");

updateCategoryOptions();
updateMapFilterOptions();
displayIssues();
updateStatistics();
displayMapReports();
renderAdminDashboard();

const trackButton = $("trackButton");
if (trackButton) trackButton.textContent = t("trackButton");

// Keep any existing tracking result understandable after a language change.
if ($("trackingResult") && $("trackingResult").dataset.issueId) {
const id = $("trackingResult").dataset.issueId;
const issue = issues.find(item => item.id === id);
if (issue) {
$("trackingResult").textContent =
t("complaintFound") + " " + t("status") + ": " +
getStatusLabel(issue.status) + " | " + issue.title;
}
}
}

/* ---------- 6. TRANSLATE SELECT OPTIONS ---------- */

function updateCategoryOptions() {
const select = $("issueCategory");
if (!select) return;

const selected = select.value;
select.innerHTML = "";

const first = document.createElement("option");
first.value = "";
first.textContent = t("selectCategory");
select.appendChild(first);

CATEGORY_VALUES.forEach(category => {
const option = document.createElement("option");
option.value = category;
option.textContent = getCategoryLabel(category);
select.appendChild(option);
});

select.value = selected;
}

function updateMapFilterOptions() {
const statusSelect = $("mapStatusFilter");
const categorySelect = $("mapCategoryFilter");

if (statusSelect) {
const selected = statusSelect.value || "All";
statusSelect.innerHTML = "";

[
["All", "allIssues"],
["Pending", "pendingStatus"],
["In Progress", "progressStatus"],
["Resolved", "resolvedStatus"]
].forEach(([value, key]) => {
const option = document.createElement("option");
option.value = value;
option.textContent = t(key);
statusSelect.appendChild(option);
});

statusSelect.value = selected;
}

if (categorySelect) {
const selected = categorySelect.value || "All";
categorySelect.innerHTML = "";

const all = document.createElement("option");
all.value = "All";
all.textContent = t("allCategories");
categorySelect.appendChild(all);

CATEGORY_VALUES.forEach(category => {
const option = document.createElement("option");
option.value = category;
option.textContent = getCategoryLabel(category);
categorySelect.appendChild(option);
});

categorySelect.value = selected;
}
}

/* ---------- 7. CATEGORY CARD CLICK ---------- */

document.querySelectorAll(".category-card").forEach(card => {
card.addEventListener("click", function () {
const category = this.dataset.category;
const categorySelect = $("issueCategory");

document.querySelectorAll(".category-card").forEach(item => {
item.classList.remove("active");
});

this.classList.add("active");

if (categorySelect) {
categorySelect.value = category;
}

const reportSection = $("report");
if (reportSection) {
reportSection.scrollIntoView({
behavior: "smooth",
block: "start"
});
}
});
});

/* ---------- 8. SUBMIT A REPORT ---------- */

const issueForm = $("issueForm");

if (issueForm) {
issueForm.addEventListener("submit", function (event) {
event.preventDefault();

const title = $("issueTitle").value.trim();
const category = $("issueCategory").value;
const description = $("issueDescription").value.trim();
const location = $("issueLocation").value.trim();

if (!title || !category || !description || !location) {
showFormMessage("successMessage", t("enterAll"), false);
return;
}

const complaintId = "CW-" + Date.now().toString().slice(-8);

const newIssue = {
id: complaintId,
title,
category,
description,
location,
status: "Pending",
date: new Date().toLocaleDateString()
};

issues.unshift(newIssue);
saveIssues();

displayIssues();
updateStatistics();
displayMapReports();
renderAdminDashboard();

issueForm.reset();

document.querySelectorAll(".category-card").forEach(card => {
card.classList.remove("active");
});

showFormMessage(
"successMessage",
t("reportSuccess") + complaintId,
true
);
});
}

/* ---------- 9. DISPLAY RECENT REPORTS ---------- */

function displayIssues() {
const container = $("recentIssues");
if (!container) return;

container.innerHTML = "";

if (issues.length === 0) {
const empty = document.createElement("p");
empty.textContent = t("noIssues");
container.appendChild(empty);
return;
}

issues.slice(0, 10).forEach(issue => {
const card = document.createElement("div");
card.className = "issue-card";

const heading = document.createElement("h3");
heading.textContent = issue.title;

const description = document.createElement("p");
description.textContent = issue.description;

const location = document.createElement("p");
location.textContent = "📍 " + issue.location;

const date = document.createElement("p");
date.textContent = "📅 " + issue.date;

const meta = document.createElement("div");
meta.className = "issue-meta";

const category = document.createElement("span");
category.className = "issue-category";
category.textContent = getCategoryLabel(issue.category);

const status = document.createElement("span");
status.className = "issue-status";
status.textContent = getStatusLabel(issue.status);

const id = document.createElement("span");
id.className = "issue-id";
id.textContent = issue.id;

meta.append(category, status, id);
card.append(heading, description, location, date, meta);
container.appendChild(card);
});
}

/* ---------- 10. UPDATE PUBLIC AND ADMIN STATISTICS ---------- */

function getCounts() {
return {
total: issues.length,
pending: issues.filter(item => item.status === "Pending").length,
progress: issues.filter(item => item.status === "In Progress").length,
resolved: issues.filter(item => item.status === "Resolved").length
};
}

function updateStatistics() {
const counts = getCounts();

if ($("totalReports")) $("totalReports").textContent = counts.total;
if ($("pendingReports")) $("pendingReports").textContent = counts.pending;
if ($("progressReports")) $("progressReports").textContent = counts.progress;
if ($("resolvedReports")) $("resolvedReports").textContent = counts.resolved;

if ($("adminTotal")) $("adminTotal").textContent = counts.total;
if ($("adminPending")) $("adminPending").textContent = counts.pending;
if ($("adminProgress")) $("adminProgress").textContent = counts.progress;
if ($("adminResolved")) $("adminResolved").textContent = counts.resolved;
}

/* ---------- 11. COMPLAINT TRACKING ---------- */

function trackComplaint() {
const input = $("trackingId");
const result = $("trackingResult");

if (!input || !result) return;

const enteredId = input.value.trim().toUpperCase();
result.dataset.issueId = "";

if (!enteredId) {
result.textContent = t("enterTracking");
return;
}

const found = issues.find(
issue => String(issue.id).toUpperCase() === enteredId
);

if (!found) {
result.textContent = t("complaintNotFound");
return;
}

result.dataset.issueId = found.id;
result.textContent =
t("complaintFound") + " " + t("status") + ": " +
getStatusLabel(found.status) + " | " + found.title;
}

if ($("trackButton")) {
$("trackButton").addEventListener("click", trackComplaint);
}

if ($("trackingId")) {
$("trackingId").addEventListener("keydown", function (event) {
if (event.key === "Enter") {
event.preventDefault();
trackComplaint();
}
});
}

/* ---------- 12. MAP / REPORT FILTER ---------- */

function displayMapReports() {
const map = $("mapView");
if (!map) return;

map.innerHTML = "";

const statusFilter = $("mapStatusFilter")?.value || "All";
const categoryFilter = $("mapCategoryFilter")?.value || "All";

const filtered = issues.filter(issue => {
const statusMatch =
statusFilter === "All" || issue.status === statusFilter;
const categoryMatch =
categoryFilter === "All" || issue.category === categoryFilter;
return statusMatch && categoryMatch;
});

if (filtered.length === 0) {
const message = document.createElement("p");
message.textContent = issues.length === 0 ? t("mapHint") : t("mapEmpty");
map.appendChild(message);
return;
}

filtered.forEach(issue => {
const item = document.createElement("div");
item.className = "issue-card map-report-card";

const heading = document.createElement("h3");
heading.textContent = issue.title;

const place = document.createElement("p");
place.textContent = "📍 " + issue.location;

const category = document.createElement("p");
category.textContent = t("category") + ": " + getCategoryLabel(issue.category);

const status = document.createElement("p");
status.textContent = t("status") + ": " + getStatusLabel(issue.status);

const id = document.createElement("p");
id.textContent = issue.id;

item.append(heading, place, category, status, id);
map.appendChild(item);
});
}

if ($("mapStatusFilter")) {
$("mapStatusFilter").addEventListener("change", displayMapReports);
}
if ($("mapCategoryFilter")) {
$("mapCategoryFilter").addEventListener("change", displayMapReports);
}

/* ---------- 13. ADMIN DASHBOARD ---------- */

function renderAdminDashboard() {
const body = $("adminReportsBody");
if (!body) return;

body.innerHTML = "";
updateStatistics();

if (issues.length === 0) {
const row = document.createElement("tr");
const cell = document.createElement("td");
cell.colSpan = 6;
cell.textContent = t("noAdminReports");
row.appendChild(cell);
body.appendChild(row);
return;
}

issues.forEach(issue => {
const row = document.createElement("tr");

const values = [
issue.id,
issue.title,
getCategoryLabel(issue.category),
issue.location,
issue.date
];

values.forEach(value => {
const cell = document.createElement("td");
cell.textContent = value;
row.appendChild(cell);
});

const statusCell = document.createElement("td");
const select = document.createElement("select");
select.className = "admin-status-select";
select.dataset.issueId = issue.id;

STATUS_VALUES.forEach(statusValue => {
const option = document.createElement("option");
option.value = statusValue;
option.textContent = getStatusLabel(statusValue);
select.appendChild(option);
});

select.value = issue.status;
statusCell.appendChild(select);
row.appendChild(statusCell);

body.appendChild(row);
});
}

// Event delegation: status dropdowns continue working after table re-render.
if ($("adminReportsBody")) {
$("adminReportsBody").addEventListener("change", function (event) {
if (!event.target.classList.contains("admin-status-select")) return;

const issueId = event.target.dataset.issueId;
const newStatus = event.target.value;

const issue = issues.find(item => item.id === issueId);
if (!issue || !STATUS_VALUES.includes(newStatus)) return;

issue.status = newStatus;
saveIssues();

displayIssues();
updateStatistics();
displayMapReports();
renderAdminDashboard();

if ($("trackingResult")?.dataset.issueId === issueId) {
trackComplaint();
}
});
}

/* ---------- 14. SIGN UP - LOCAL DEMO ---------- */

const signupForm = $("userSignupForm");

if (signupForm) {
signupForm.addEventListener("submit", function (event) {
event.preventDefault();

const name = $("signupName").value.trim();
const email = $("signupEmail").value.trim().toLowerCase();
const phone = $("signupPhone").value.trim();
const password = $("signupPassword").value;
const confirm = $("confirmPassword").value;

if (!name || !email || !phone || !password || !confirm) {
showFormMessage("signupMessage", t("fillSignup"), false);
return;
}

if (password.length < 6) {
showFormMessage("signupMessage", t("passwordShort"), false);
return;
}

if (password !== confirm) {
showFormMessage("signupMessage", t("passwordMismatch"), false);
return;
}

const users = safeRead("civicWatchUsers", []);
const userList = Array.isArray(users) ? users : [];

if (userList.some(user => user.email === email)) {
showFormMessage("signupMessage", t("emailExists"), false);
return;
}

userList.push({ name, email, phone, password });
safeSave("civicWatchUsers", userList);

signupForm.reset();
showFormMessage("signupMessage", t("signupSuccess"), true);
});
}

/* ---------- 15. LOGIN - LOCAL DEMO ---------- */

const loginForm = $("userLoginForm");

if (loginForm) {
loginForm.addEventListener("submit", function (event) {
event.preventDefault();

const email = $("loginEmail").value.trim().toLowerCase();
const password = $("loginPassword").value;

if (!email || !password) {
showFormMessage("loginMessage", t("enterLogin"), false);
return;
}

const users = safeRead("civicWatchUsers", []);
const userList = Array.isArray(users) ? users : [];

const user = userList.find(
item => item.email === email && item.password === password
);

if (!user) {
showFormMessage("loginMessage", t("invalidLogin"), false);
return;
}

safeSave("civicWatchCurrentUser", {
name: user.name,
email: user.email
});

showFormMessage(
"loginMessage",
t("loginSuccess") + " " + user.name,
true
);

loginForm.reset();
});
}

/* ---------- 16. LANGUAGE SELECT EVENT ---------- */

if ($("languageSelect")) {
$("languageSelect").addEventListener("change", function () {
changeLanguage(this.value);
});
}

/* ---------- 17. INITIALIZE WEBSITE ---------- */

document.addEventListener("DOMContentLoaded", function () {
loadIssues();

let savedLanguage = "en";
try {
savedLanguage = localStorage.getItem("civicWatchLanguage") || "en";
} catch (error) {
console.warn("Saved language could not be read.", error);
}

changeLanguage(savedLanguage);
console.log("CivicVoice loaded successfully.");
});




