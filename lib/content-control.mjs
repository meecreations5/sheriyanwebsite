import {DELIVERY_FIELDS,validDeliveryValue} from './delivery-estimates.mjs';
import {BESPOKE_FORM_FIELDS,validBespokeFormValue} from './bespoke-form-v12212.mjs';
import {POLICY_FIELDS,validPolicyValue} from './policy-consistency-v1229.mjs';
import {FOOTER_TYPOGRAPHY_FIELDS,validFooterTypographyValue} from './footer-typography-v1228.mjs';
import {CONTACT_VISUAL_FIELDS,validContactVisualValue} from './contact-visual.mjs';
import {FEEDBACK_FIELDS,validFeedbackValue} from './client-feedback-v1224.mjs';
export const CONTENT_FIELDS={
  ...FEEDBACK_FIELDS,
  ...BESPOKE_FORM_FIELDS,
  ...POLICY_FIELDS,
  ...DELIVERY_FIELDS,
  ...FOOTER_TYPOGRAPHY_FIELDS,
  ...CONTACT_VISUAL_FIELDS,
  "collectionMadeToMeasureNoticeV123813": {
    "group": "collections",
    "label": "Made-to-measure notice under the Collection heading",
    "default": "Each collection piece is made to your size as we hold no ready stock. The design is made exactly as shown and cannot be changed."
  },
  "collectionMadeToMeasureCardV123813": {
    "group": "collections",
    "label": "Made-to-measure caption under each design name",
    "default": "Crafted To Your Measurements"
  },
  "collectionsExplore": {
    "group": "collections",
    "label": "Explore heading",
    "default": "EXPLORE THE LOOKS"
  },
  "collectionsCard": {
    "group": "collections",
    "label": "Collection card action",
    "default": "Explore All Looks ↗"
  },
  "categoryExplore": {
    "group": "collection",
    "label": "Back to all looks",
    "default": "Explore All Looks ↗"
  },
  "lookKicker": {
    "group": "look",
    "label": "Look category label",
    "default": "COLLECTION / SHANERYN"
  },
  "lookGallery": {
    "group": "look",
    "label": "Gallery label",
    "default": "COLLECTION"
  },
  "lookRelated": {
    "group": "look",
    "label": "Related looks heading",
    "default": "Explore other looks."
  },
  "accessoriesComing": {
    "group": "accessories",
    "label": "Coming soon heading",
    "default": "Coming Soon"
  },
  "stylingAppointment": {
    "group": "styling-services",
    "label": "Appointment heading",
    "default": "Select a Service & Book Your Appointment"
  },
  "appointmentTitle": {
    "group": "appointment",
    "label": "Appointment heading",
    "default": "Book Your Appointment"
  },
  "bespokeMeasurementHelp": {
    "group": "bespoke",
    "label": "Garment instructions",
    "default": "Select your garment type. Enter the measurements shown for that silhouette."
  },
  "bespokeReview": {
    "group": "bespoke",
    "label": "Review measurements button",
    "default": "REVIEW MEASUREMENTS ↗"
  },
  "bespokeSubmit": {
    "group": "bespoke",
    "label": "Submit measurements button",
    "default": "SUBMIT YOUR MEASUREMENTS ↗"
  },
  "bespokeWaysLabel": {
    "group": "bespoke",
    "label": "Ways to work label",
    "default": "BESPOKE / YOUR WAY"
  },
  "bespokeStudioLabel": {
    "group": "bespoke",
    "label": "Studio label",
    "default": "01 / THE STUDIO"
  },
  "bespokeOnlineLabel": {
    "group": "bespoke",
    "label": "Online label",
    "default": "02 / FROM ANYWHERE"
  },
  "bespokeStudioTitle": {
    "group": "bespoke",
    "label": "Studio title",
    "default": "In-Studio Bespoke"
  },
  "bespokeOnlineTitle": {
    "group": "bespoke",
    "label": "Online title",
    "default": "Online Bespoke"
  },
  "bespokeHow": {
    "group": "bespoke",
    "label": "Process label",
    "default": "How it works"
  },
  "selectHere": {
    "group": "Shared forms",
    "label": "Service dropdown placeholder",
    "default": "SELECT HERE"
  },
  "measurementGuideHint": {
    "group": "Shared forms",
    "label": "Measurement guide expand label",
    "default": "View measuring guide +"
  },
  "measurementInches": {
    "group": "Shared forms",
    "label": "Measurement unit explanation",
    "default": "Measurements in INCHES (in)"
  },
  "referenceRemove": {
    "group": "Shared forms",
    "label": "Reference image remove action",
    "default": "REMOVE IMAGE ×"
  },
  "referenceHelp": {
    "group": "Shared forms",
    "label": "Reference image help",
    "default": "JPG, PNG or WebP · maximum 3 MB. Only SHANERYN studio staff can view submitted images."
  },
  "measurementGuide": {
    "group": "Shared forms",
    "label": "Measurement guide title",
    "default": "HOW TO MEASURE YOURSELF "
  },
  "referenceUpload": {
    "group": "Shared forms",
    "label": "Reference image upload label",
    "default": "UPLOAD REFERENCE IMAGE (OPTIONAL)"
  },
  "contactSubmit": {
    "group": "contact",
    "label": "Contact submit button",
    "default": "SEND ENQUIRY "
  },
  "buyNow": {
    "group": "Look Details",
    "label": "Purchase button",
    "default": "BUY IT NOW"
  },
  "viewMeasurements": {
    "group": "Look Details",
    "label": "Mobile details button",
    "default": "View details & measurements"
  },
  "founderLinkedin": {
    "group": "Our Story",
    "label": "LinkedIn button",
    "default": "CONNECT WITH SHIVANI ON LINKEDIN ↗"
  },
  "savedEnquire": {
    "group": "Saved Looks",
    "label": "Saved looks enquiry",
    "default": "ENQUIRE ABOUT MY EDIT"
  },
  "savedHelp": {
    "group": "Saved Looks",
    "label": "Saved looks explanation",
    "default": "Saved locally in this browser; no account is required."
  },
  "formSending": {
    "group": "Shared forms",
    "label": "Sending status",
    "default": "Sending your request securely…"
  },
  "formRequired": {
    "group": "Shared forms",
    "label": "Required fields status",
    "default": "Please complete the required fields."
  },
  "formReceived": {
    "group": "Shared forms",
    "label": "Successful submission",
    "default": "Request received. Your reference is {{reference}}."
  },
  "formAppointmentReceived": {
    "group": "Shared forms",
    "label": "Appointment success follow-up",
    "default": "The studio will confirm availability."
  },
  "formEnquiryReceived": {
    "group": "Shared forms",
    "label": "Enquiry success follow-up",
    "default": "Our team will be in touch."
  },
  "formError": {
    "group": "Shared forms",
    "label": "Submission failure",
    "default": "Unable to send: {{error}}. Please try again."
  },
  "formPrivacy": {
    "group": "Shared forms",
    "label": "Privacy explanation",
    "default": "Your details and any reference photo are sent to the SHANERYN studio to respond to your request."
  },
  "formPrivacyLink": {
    "group": "Shared forms",
    "label": "Privacy link label",
    "default": "Privacy policy"
  },
  "cookieKicker": {
    "group": "Cookie & consent",
    "label": "Kicker",
    "default": "YOUR PRIVACY, YOUR CHOICE"
  },
  "cookieTitle": {
    "group": "Cookie & consent",
    "label": "Title",
    "default": "Cookies & privacy"
  },
  "cookieBody": {
    "group": "Cookie & consent",
    "label": "Body",
    "default": "We use essential storage for site features such as Saved Looks. With your permission, Firebase Analytics helps us understand site visits. Reject All keeps optional analytics off; essential storage remains active."
  },
  "cookiePrivacy": {
    "group": "Cookie & consent",
    "label": "Privacy",
    "default": "Privacy policy"
  },
  "cookieDetails": {
    "group": "Cookie & consent",
    "label": "Details",
    "default": "Cookie details"
  },
  "cookieReject": {
    "group": "Cookie & consent",
    "label": "Reject",
    "default": "Reject All"
  },
  "cookieAccept": {
    "group": "Cookie & consent",
    "label": "Accept",
    "default": "Accept All"
  },
  "cookiePreferences": {
    "group": "Cookie & consent",
    "label": "Preferences",
    "default": "Preferences"
  },
  "cookiePanelKicker": {
    "group": "Cookie & consent",
    "label": "PanelKicker",
    "default": "SHANERYN / PRIVACY"
  },
  "cookiePanelTitle": {
    "group": "Cookie & consent",
    "label": "PanelTitle",
    "default": "Cookie preferences"
  },
  "cookiePanelBody": {
    "group": "Cookie & consent",
    "label": "PanelBody",
    "default": "Choose whether to allow optional analytics. You can change this choice at any time from the page footer."
  },
  "cookieEssential": {
    "group": "Cookie & consent",
    "label": "Essential",
    "default": "Essential site storage"
  },
  "cookieEssentialBody": {
    "group": "Cookie & consent",
    "label": "EssentialBody",
    "default": "Saved Looks, remembering your choice and secure admin access. Always active."
  },
  "cookieAlways": {
    "group": "Cookie & consent",
    "label": "Always",
    "default": "Always on"
  },
  "cookieAnalytics": {
    "group": "Cookie & consent",
    "label": "Analytics",
    "default": "Site usage analytics"
  },
  "cookieAnalyticsBody": {
    "group": "Cookie & consent",
    "label": "AnalyticsBody",
    "default": "Firebase Analytics may store first-party analytics cookies and send visit information to Google."
  },
  "cookieSave": {
    "group": "Cookie & consent",
    "label": "Save",
    "default": "Save choices"
  },
  "footerPrivacy": {
    "group": "Shared navigation",
    "label": "footerPrivacy",
    "default": "Privacy"
  },
  "footerCookies": {
    "group": "Shared navigation",
    "label": "footerCookies",
    "default": "Cookies"
  },
  "footerTerms": {
    "group": "Shared navigation",
    "label": "footerTerms",
    "default": "Terms"
  },
  "footerPreferences": {
    "group": "Shared navigation",
    "label": "footerPreferences",
    "default": "Cookie preferences"
  },
  "legalCollections": {
    "group": "Shared navigation",
    "label": "legalCollections",
    "default": "Collections"
  },
  "legalContact": {
    "group": "Shared navigation",
    "label": "legalContact",
    "default": "Contact"
  },
  "privacyEyebrow": {
    "group": "privacy legal page",
    "label": "Eyebrow",
    "default": "YOUR PRIVACY"
  },
  "privacyTitle": {
    "group": "privacy legal page",
    "label": "Title",
    "default": "Privacy Policy"
  },
  "privacyText1": {
    "group": "privacy legal page",
    "label": "Content 1",
    "default": "House of SHANERYN respects the personal information you choose to share when exploring our collections and contacting the studio. This notice explains the types of information used by the current website."
  },
  "privacyText2": {
    "group": "privacy legal page",
    "label": "Content 2",
    "default": "Information you provide"
  },
  "privacyText3": {
    "group": "privacy legal page",
    "label": "Content 3",
    "default": "When you send an enquiry or request an appointment, the form may collect your name, email address, telephone number, preferred appointment time, chosen service, selected look, descriptions of your requirements, body measurements (required for a Bespoke measurement submission, otherwise optional) and any reference image you upload. Information is collected when you submit the form."
  },
  "privacyText4": {
    "group": "privacy legal page",
    "label": "Content 4",
    "default": "Why we use it"
  },
  "privacyText5": {
    "group": "privacy legal page",
    "label": "Content 5",
    "default": "We use the information to respond to your request, discuss garments and services, arrange appointments, consider fit or styling requirements, and maintain a record of studio communications. Sending an enquiry does not create an online purchase."
  },
  "privacyText6": {
    "group": "privacy legal page",
    "label": "Content 6",
    "default": "Where information is processed"
  },
  "privacyText7": {
    "group": "privacy legal page",
    "label": "Content 7",
    "default": "Requests and photographs are handled through the website's Firebase and Google Cloud services and made available to authorised studio staff through the private content-management system. Uploaded customer reference photographs are not intentionally placed in the public catalogue."
  },
  "privacyText8": {
    "group": "privacy legal page",
    "label": "Content 8",
    "default": "Saved Looks and analytics"
  },
  "privacyText9": {
    "group": "privacy legal page",
    "label": "Content 9",
    "default": "Saved Looks are stored on your own device. We use essential site storage to remember privacy choices and support site features. Firebase Analytics is optional and is not initialised until you accept it through our cookie preferences. If you withdraw consent, future Analytics collection is disabled."
  },
  "privacyText10": {
    "group": "privacy legal page",
    "label": "Content 10",
    "default": "Videos and external links"
  },
  "privacyText11": {
    "group": "privacy legal page",
    "label": "Content 11",
    "default": "When you choose to view an external video or follow a social link, the third-party service may process information under its own privacy terms. You can browse the core catalogue without enabling optional analytics."
  },
  "privacyText12": {
    "group": "privacy legal page",
    "label": "Content 12",
    "default": "Access, corrections and questions"
  },
  "privacyText13": {
    "group": "privacy legal page",
    "label": "Content 13",
    "default": "Contact us using the "
  },
  "privacyText14": {
    "group": "privacy legal page",
    "label": "Content 14",
    "default": "Contact page"
  },
  "privacyText15": {
    "group": "privacy legal page",
    "label": "Content 15",
    "default": " if you wish to ask about your personal information, request a correction or deletion, or withdraw a communication request. Requests may be subject to lawful record-keeping requirements."
  },
  "privacyText16": {
    "group": "privacy legal page",
    "label": "Content 16",
    "default": "Retention and updates"
  },
  "privacyText17": {
    "group": "privacy legal page",
    "label": "Content 17",
    "default": "Enquiry and appointment records are retained for the studio's service and operational purposes. The final retention schedule and responsible privacy contact must be approved by House of SHANERYN before publication of the legal notice. We will update this policy when processing practices or legal requirements change."
  },
  "privacyText18": {
    "group": "privacy legal page",
    "label": "Content 18",
    "default": "Draft for studio/legal review · 27 November 2026"
  },
  "termsEyebrow": {
    "group": "terms legal page",
    "label": "Eyebrow",
    "default": "HOUSE OF SHANERYN"
  },
  "termsTitle": {
    "group": "terms legal page",
    "label": "Title",
    "default": "Terms & Conditions"
  },
  "termsText1": {
    "group": "terms legal page",
    "label": "Content 1",
    "default": "This website shares SHANERYN collections, accessory products, bespoke services and styling information. It is an enquiry-led website; it does not accept online payments or confirm purchases automatically."
  },
  "termsText2": {
    "group": "terms legal page",
    "label": "Content 2",
    "default": "Enquiries and appointments"
  },
  "termsText3": {
    "group": "terms legal page",
    "label": "Content 3",
    "default": "Sending an enquiry does not confirm a product order or appointment. Our studio will discuss availability, measurements, design, pricing and any next steps with you directly. Appointment dates and times remain requests until confirmed by the studio."
  },
  "termsText4": {
    "group": "terms legal page",
    "label": "Content 4",
    "default": "Photographs, details and prices"
  },
  "termsText5": {
    "group": "terms legal page",
    "label": "Content 5",
    "default": "Product images are illustrative of the corresponding SHANERYN look. Details, prices, availability and design options may change and are subject to confirmation directly with the studio before any commitment."
  },
  "termsText6": {
    "group": "terms legal page",
    "label": "Content 6",
    "default": "Your reference photographs"
  },
  "termsText7": {
    "group": "terms legal page",
    "label": "Content 7",
    "default": "Only upload images you have permission to share for the purpose of discussing your desired garment, look or styling. Do not submit confidential information unrelated to your request."
  },
  "termsText8": {
    "group": "terms legal page",
    "label": "Content 8",
    "default": "Content and external links"
  },
  "termsText9": {
    "group": "terms legal page",
    "label": "Content 9",
    "default": "The website's brand photography, design and copy should not be reproduced commercially without permission. External websites are operated independently and have their own policies."
  },
  "termsText10": {
    "group": "terms legal page",
    "label": "Content 10",
    "default": "Questions"
  },
  "termsText11": {
    "group": "terms legal page",
    "label": "Content 11",
    "default": "For product or service queries, reach us through our "
  },
  "termsText12": {
    "group": "terms legal page",
    "label": "Content 12",
    "default": "Contact page"
  },
  "termsText13": {
    "group": "terms legal page",
    "label": "Content 13",
    "default": ". Final commercial terms are provided through direct studio communications."
  },
  "termsText14": {
    "group": "terms legal page",
    "label": "Content 14",
    "default": "Draft for studio/legal review · 27 November 2026"
  },
  "cookiesEyebrow": {
    "group": "cookies legal page",
    "label": "Eyebrow",
    "default": "PRIVACY SETTINGS"
  },
  "cookiesTitle": {
    "group": "cookies legal page",
    "label": "Title",
    "default": "Cookie Policy"
  },
  "cookiesText1": {
    "group": "cookies legal page",
    "label": "Content 1",
    "default": "We separate essential site features from optional analytics. You can reject analytics without losing access to our collections, Saved Looks or enquiry forms."
  },
  "cookiesText2": {
    "group": "cookies legal page",
    "label": "Content 2",
    "default": "Essential storage"
  },
  "cookiesText3": {
    "group": "cookies legal page",
    "label": "Content 3",
    "default": "The website uses local device storage to remember Saved Looks and your cookie choice. An authorised CMS login also uses a secure, HTTP-only session cookie. These features do not depend on optional Analytics consent."
  },
  "cookiesText4": {
    "group": "cookies legal page",
    "label": "Content 4",
    "default": "Optional analytics"
  },
  "cookiesText5": {
    "group": "cookies legal page",
    "label": "Content 5",
    "default": "If you choose to accept analytics, Firebase Analytics may place first-party analytics cookies (such as names beginning "
  },
  "cookiesText6": {
    "group": "cookies legal page",
    "label": "Content 6",
    "default": "_ga"
  },
  "cookiesText7": {
    "group": "cookies legal page",
    "label": "Content 7",
    "default": ") to understand visits and interactions. Analytics is off until you opt in. Withdrawing consent stops future collection; some browser-side analytics cookies may be removed when preferences change."
  },
  "cookiesText8": {
    "group": "cookies legal page",
    "label": "Content 8",
    "default": "Videos and third-party websites"
  },
  "cookiesText9": {
    "group": "cookies legal page",
    "label": "Content 9",
    "default": "External videos and social-media destinations may have their own cookies. A video loaded after you choose to play it is subject to the provider's terms. These services are separate from Firebase Analytics consent."
  },
  "cookiesText10": {
    "group": "cookies legal page",
    "label": "Content 10",
    "default": "Change your preference"
  },
  "cookiesText11": {
    "group": "cookies legal page",
    "label": "Content 11",
    "default": "Use the button below at any time. Your choice is stored on this device for up to 180 days, after which we may ask again."
  },
  "cookiesText12": {
    "group": "cookies legal page",
    "label": "Content 12",
    "default": "Manage cookie preferences"
  },
  "cookiesText13": {
    "group": "cookies legal page",
    "label": "Content 13",
    "default": "Draft for studio/legal review · 27 November 2026"
  },
  "menu_home": {
    "group": "Mobile menu",
    "label": "Homepage label",
    "default": "Homepage"
  },
  "menuLink_home": {
    "group": "Mobile menu",
    "label": "Homepage destination",
    "default": "/",
    "kind": "url"
  },
  "menu_collection": {
    "group": "Mobile menu",
    "label": "Collection label",
    "default": "Collection"
  },
  "menuLink_collection": {
    "group": "Mobile menu",
    "label": "Collection destination",
    "default": "/collections",
    "kind": "url"
  },
  "menu_saved": {
    "group": "Mobile menu",
    "label": "Saved Looks label",
    "default": "Saved Looks"
  },
  "menu_accessories": {
    "group": "Mobile menu",
    "label": "Accessories label",
    "default": "Accessories"
  },
  "menuLink_accessories": {
    "group": "Mobile menu",
    "label": "Accessories destination",
    "default": "/accessories",
    "kind": "url"
  },
  "menu_bespoke": {
    "group": "Mobile menu",
    "label": "Bespoke label",
    "default": "Bespoke"
  },
  "menuLink_bespoke": {
    "group": "Mobile menu",
    "label": "Bespoke destination",
    "default": "/bespoke",
    "kind": "url"
  },
  "menu_styling": {
    "group": "Mobile menu",
    "label": "Styling Services label",
    "default": "Styling Services"
  },
  "menuLink_styling": {
    "group": "Mobile menu",
    "label": "Styling Services destination",
    "default": "/styling-services",
    "kind": "url"
  },
  "menu_film": {
    "group": "Mobile menu",
    "label": "Fashion Film label",
    "default": "Fashion Film"
  },
  "menuLink_film": {
    "group": "Mobile menu",
    "label": "Fashion Film destination",
    "default": "/film",
    "kind": "url"
  },
  "menu_story": {
    "group": "Mobile menu",
    "label": "Our Story label",
    "default": "Our Story"
  },
  "menuLink_story": {
    "group": "Mobile menu",
    "label": "Our Story destination",
    "default": "/story",
    "kind": "url"
  },
  "menu_testimonials": {
    "group": "Mobile menu",
    "label": "Testimonials label",
    "default": "Testimonials"
  },
  "menuLink_testimonials": {
    "group": "Mobile menu",
    "label": "Testimonials destination",
    "default": "/testimonials",
    "kind": "url"
  },
  "menu_contact": {
    "group": "Mobile menu",
    "label": "Our Contact label",
    "default": "Our Contact"
  },
  "menuLink_contact": {
    "group": "Mobile menu",
    "label": "Our Contact destination",
    "default": "/contact",
    "kind": "url"
  },
  "menu_appointment": {
    "group": "Mobile menu",
    "label": "Enquire / Book Your Appointment label",
    "default": "Enquire / Book Your Appointment"
  },
  "menuLink_appointment": {
    "group": "Mobile menu",
    "label": "Enquire / Book Your Appointment destination",
    "default": "/appointment",
    "kind": "url"
  },
  "dock_home": {
    "group": "Mobile bottom navigation",
    "label": "Home label",
    "default": "Home"
  },
  "dock_explore": {
    "group": "Mobile bottom navigation",
    "label": "Collections label",
    "default": "Collections"
  },
  "dock_bespoke": {
    "group": "Mobile bottom navigation",
    "label": "Bespoke label",
    "default": "Bespoke"
  },
  "dock_appointment": {
    "group": "Mobile bottom navigation",
    "label": "Appointment label",
    "default": "Appointment"
  },
  "dock_menu": {
    "group": "Mobile bottom navigation",
    "label": "More label",
    "default": "More"
  },
  "appointmentSubmit": {
    "group": "Shared forms",
    "label": "Appointment submit button",
    "default": "SEND APPOINTMENT REQUEST "
  },
  "appointmentNote": {
    "group": "Shared forms",
    "label": "Appointment confirmation note",
    "default": "This sends an appointment request to the studio. Your preferred time is not confirmed until the studio accepts it."
  },
  "contactClarity": {
    "group": "contact",
    "label": "Enquiry privacy note",
    "default": "Your enquiry will be sent securely to the SHANERYN team. We will contact you using the details you provide."
  },
  "contactNote": {
    "group": "contact",
    "label": "Enquiry confirmation note",
    "default": "Your request is saved securely and reviewed by the SHANERYN studio team."
  },
  "headerCollections": {
    "group": "Header",
    "label": "Collections label",
    "default": "Collections"
  },
  "headerCollectionsLink": {
    "group": "Header",
    "label": "Collections destination",
    "default": "/collections",
    "kind": "url"
  },
  "headerBespoke": {
    "group": "Header",
    "label": "Bespoke label",
    "default": "Bespoke"
  },
  "headerBespokeLink": {
    "group": "Header",
    "label": "Bespoke destination",
    "default": "/bespoke",
    "kind": "url"
  },
  "headerStory": {
    "group": "Header",
    "label": "Our Story label",
    "default": "Our Story"
  },
  "headerStoryLink": {
    "group": "Header",
    "label": "Our Story destination",
    "default": "/story",
    "kind": "url"
  },
  "headerStyling": {
    "group": "Header",
    "label": "Styling Services label",
    "default": "Styling Services"
  },
  "headerStylingLink": {
    "group": "Header",
    "label": "Styling Services destination",
    "default": "/styling-services",
    "kind": "url"
  },
  "footerHome": {
    "group": "Footer",
    "label": "Homepage label",
    "default": "Homepage"
  },
  "footerHomeLink": {
    "group": "Footer",
    "label": "Homepage destination",
    "default": "/",
    "kind": "url"
  },
  "footerCollection": {
    "group": "Footer",
    "label": "Collections label",
    "default": "Collections"
  },
  "footerCollectionLink": {
    "group": "Footer",
    "label": "Collections destination",
    "default": "/collections",
    "kind": "url"
  },
  "footerStyles": {
    "group": "Footer",
    "label": "Shop by Style label",
    "default": "Shop by Style"
  },
  "footerStylesLink": {
    "group": "Footer",
    "label": "Shop by Style destination",
    "default": "/#occasion",
    "kind": "url"
  },
  "footerStory": {
    "group": "Footer",
    "label": "Our Story label",
    "default": "Our Story"
  },
  "footerStoryLink": {
    "group": "Footer",
    "label": "Our Story destination",
    "default": "/story",
    "kind": "url"
  },
  "footerBespoke": {
    "group": "Footer",
    "label": "Bespoke label",
    "default": "Bespoke"
  },
  "footerBespokeLink": {
    "group": "Footer",
    "label": "Bespoke destination",
    "default": "/bespoke",
    "kind": "url"
  },
  "footerStyling": {
    "group": "Footer",
    "label": "Styling Services label",
    "default": "Styling Services"
  },
  "footerStylingLink": {
    "group": "Footer",
    "label": "Styling Services destination",
    "default": "/styling-services",
    "kind": "url"
  },
  "footerFilm": {
    "group": "Footer",
    "label": "Fashion Film label",
    "default": "Fashion Film"
  },
  "footerFilmLink": {
    "group": "Footer",
    "label": "Fashion Film destination",
    "default": "/film",
    "kind": "url"
  },
  "footerTestimonials": {
    "group": "Footer",
    "label": "Testimonials label",
    "default": "Testimonials"
  },
  "footerTestimonialsLink": {
    "group": "Footer",
    "label": "Testimonials destination",
    "default": "/testimonials",
    "kind": "url"
  },
  "footerContact": {
    "group": "Footer",
    "label": "Request Details label",
    "default": "Request Details"
  },
  "footerContactLink": {
    "group": "Footer",
    "label": "Request Details destination",
    "default": "/contact",
    "kind": "url"
  },
  "footerAppointment": {
    "group": "Footer",
    "label": "Book Your Appointment ↗ label",
    "default": "Book Your Appointment ↗"
  },
  "footerAppointmentLink": {
    "group": "Footer",
    "label": "Book Your Appointment ↗ destination",
    "default": "/appointment",
    "kind": "url"
  },
  "footerAccessories": {
    "group": "Footer",
    "label": "Accessories ↗ label",
    "default": "Accessories ↗"
  },
  "footerAccessoriesLink": {
    "group": "Footer",
    "label": "Accessories ↗ destination",
    "default": "/accessories",
    "kind": "url"
  },
  "footerExplore": {
    "group": "Footer",
    "label": "Explore",
    "default": "Explore"
  },
  "footerWorld": {
    "group": "Footer",
    "label": "The World",
    "default": "The World"
  },
  "footerConnect": {
    "group": "Footer",
    "label": "Connect",
    "default": "Connect"
  },
  "footerSaved": {
    "group": "Footer",
    "label": "Saved Looks",
    "default": "Saved Looks"
  },
  "footerCopyright": {
    "group": "Footer",
    "label": "© 2026 SHANERYN",
    "default": "© 2026 SHANERYN"
  },
  "footerStatement": {
    "group": "Footer",
    "label": "Personal enquiries only · No online checkout",
    "default": "Personal enquiries only · No online checkout"
  }
};
export const contentValue=(values,key)=>typeof values?.[key]==='string'?values[key]:CONTENT_FIELDS[key]?.default||'';
export function safeContentLink(v){return typeof v==='string'&&v.length<=1800&&(/^\/(?!\/)[^\s<>\\]*$/.test(v)||/^#[a-zA-Z][\w-]*$/.test(v)||/^https:\/\/[^\s<>\\]+$/.test(v));}
export function validateContentValues(input){if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Invalid content values');const output={};for(const [key,value] of Object.entries(input)){if(!Object.hasOwn(CONTENT_FIELDS,key)||typeof value!=='string'||value.length>12000)throw Error('Invalid content field: '+key);if((key==='collectionMadeToMeasureNoticeV123813'||key==='collectionMadeToMeasureCardV123813')&&(!value.trim()||value.length>(key==='collectionMadeToMeasureNoticeV123813'?600:100)))throw Error('Invalid content field: '+key+' must have visible text within the character limit');if((key.startsWith('menu_')||key.startsWith('dock_')||['cookieReject','cookieAccept','cookieSave','cookiePreferences','formReceived','formError','buyNow','contactSubmit','appointmentSubmit','selectHere'].includes(key))&&!value.trim())throw Error('Invalid content field: '+key+' must not be blank');if(CONTENT_FIELDS[key].kind==='url'&&!safeContentLink(value))throw Error('Invalid content link: '+key);if(key==='formReceived'&&!value.includes('{{reference}}'))throw Error('Successful submission must include {{reference}}');if(key==='formError'&&!value.includes('{{error}}'))throw Error('Failure message must include {{error}}');if(!validBespokeFormValue(key,value)||!validFeedbackValue(key,value)||!validContactVisualValue(key,value)||!validFooterTypographyValue(key,value)||!validPolicyValue(key,value)||!validDeliveryValue(key,value))throw Error('Invalid content field: '+key);output[key]=value;}if(JSON.stringify(output).length>250000)throw Error('Content limit exceeded');return output;}
export const SHARED_LINKS=[["headerCollections", ".site-header .nav-primary a[href=\"/collections\"]", "Collections", "/collections"], ["headerBespoke", ".site-header .nav-primary a[href=\"/bespoke\"]", "Bespoke", "/bespoke"], ["headerStory", ".site-header .nav-right a[href=\"/story\"]", "Our Story", "/story"], ["headerStyling", ".site-header .nav-right a[href=\"/styling-services\"]", "Styling Services", "/styling-services"], ["footerHome", ".footer-grid a[href=\"/\"]", "Homepage", "/"], ["footerCollection", ".footer-grid a[href=\"/collections\"]", "Collections", "/collections"], ["footerStyles", ".footer-grid a[href=\"/#occasion\"]", "Shop by Style", "/#occasion"], ["footerStory", ".footer-grid a[href=\"/story\"]", "Our Story", "/story"], ["footerBespoke", ".footer-grid a[href=\"/bespoke\"]", "Bespoke", "/bespoke"], ["footerStyling", ".footer-grid a[href=\"/styling-services\"]", "Styling Services", "/styling-services"], ["footerFilm", ".footer-grid a[href=\"/film\"]", "Fashion Film", "/film"], ["footerTestimonials", ".footer-grid a[href=\"/testimonials\"]", "Testimonials", "/testimonials"], ["footerContact", ".footer-grid a[href=\"/contact\"]", "Request Details", "/contact"], ["footerAppointment", ".footer-grid .v119-appointment-nav", "Book Your Appointment ↗", "/appointment"], ["footerAccessories", ".footer-grid .v119-accessories-nav", "Accessories ↗", "/accessories"]];
export const MENU_ITEMS=[["home", "Homepage", "/"], ["collection", "Collection", "/collections"], ["saved", "Saved Looks", "#saved"], ["accessories", "Accessories", "/accessories"], ["bespoke", "Bespoke", "/bespoke"], ["styling", "Styling Services", "/styling-services"], ["film", "Fashion Film", "/film"], ["story", "Our Story", "/story"], ["testimonials", "Testimonials", "/testimonials"], ["contact", "Our Contact", "/contact"], ["appointment", "Enquire / Book Your Appointment", "/appointment"]];
export const SERVER_COPY=[["collections", "collectionsExplore", ".collections-top .eyebrow"], ["collections", "collectionsCard", ".cms-curated-showcase .cms-curated-name small"], ["collection", "categoryExplore", ".ep-collection-hero a[href*=\"collections\"]"], ["look", "lookKicker", ".ld-sticky-kicker"], ["look", "lookGallery", ".ld-gallery-intro span:first-child"], ["look", "lookRelated", ".ep-related h2"], ["accessories", "accessoriesComing", ".sh-accessories-coming-soon h2"], ["styling-services", "stylingAppointment", "#v67-book-title"], ["appointment", "appointmentTitle", "#v67-book-title"], ["bespoke", "bespokeMeasurementHelp", "#v49-measure-mode-help"], ["bespoke", "bespokeReview", "#cv3-measure-form button[type=submit]"], ["bespoke", "bespokeSubmit", "#v119-bespoke-submit"], ["bespoke", "bespokeWaysLabel", "#ways-to-work > .v119-wrap > .v119-eyebrow"], ["bespoke", "bespokeStudioLabel", ".v119-journey-card:first-child > .v119-eyebrow"], ["bespoke", "bespokeOnlineLabel", ".v119-journey-card:nth-child(2) > .v119-eyebrow"], ["bespoke", "bespokeStudioTitle", ".v119-journey-card:first-child > h3"], ["bespoke", "bespokeOnlineTitle", ".v119-journey-card:nth-child(2) > h3"], ["bespoke", "bespokeHow", ".v119-journey-card > p:not(.v119-eyebrow)"], ["*", "selectHere", "#v67-book-service option[value=\"\"],#contact-interest option[value=\"\"]"], ["*", "measurementGuideHint", ".v119-measuring-guide summary > span"], ["*", "measurementInches", ".v119-inches-rule strong"], ["*", "referenceRemove", ".v1195-remove-photo"], ["*", "referenceHelp", ".v1195-reference-upload small"]];
export const SERVER_TEXT_NODES=[["*", "measurementGuide", ".v119-measuring-guide summary"], ["*", "referenceUpload", ".v1195-reference-upload > label"], ["contact", "contactSubmit", "#ep-contact-submit"]];
export function applyContentControl($,slug,values){const menuLinks=MENU_ITEMS.map(([key,label,href])=>[key,label,href,href==='#saved'?$('#mobile-menu button[data-open-saved]'):$('#mobile-menu a').filter((_,node)=>$(node).attr('href')===href)]);for(const [key,label,href,link] of menuLinks){link.attr('data-sh-menu-key',key);const name=values?.['menu_'+key],target=values?.['menuLink_'+key];if(typeof name==='string')link.each((_,node)=>{const text=(node.children||[]).find(n=>n.type==='text');if(text)text.data=name;else $(node).prepend($('<span>').text(name));if(href==='#saved')$(node).attr('aria-label',name);});if(href!=='#saved'&&safeContentLink(target))link.attr('href',target);}const sharedLinks=SHARED_LINKS.map(([key,selector])=>[key,$(selector)]);for(const [key,link] of sharedLinks){link.attr('data-sh-shared-key',key);if(typeof values?.[key]==='string')link.text(values[key]).attr('data-sh-cms-copy',key);if(safeContentLink(values?.[key+'Link']))link.attr('href',values[key+'Link']);}for(const [scope,key,selector] of [...SERVER_COPY,["*", "footerExplore", ".footer-grid .footer-col:nth-child(1) h4"],["*", "footerWorld", ".footer-grid .footer-col:nth-child(2) h4"],["*", "footerConnect", ".footer-grid .footer-col:nth-child(3) h4"],["*", "footerSaved", ".footer-grid button[data-open-saved]"],["*", "footerCopyright", ".footer-bottom > span:first-child"],["*", "footerStatement", ".footer-bottom > span:nth-child(2)"],["*","appointmentNote","#v67-appointment-form .ep-smallnote:first"],["contact","contactClarity","#v49-contact-clarity"],["contact","contactNote","#ep-contact-form .ep-smallnote:first"]]){if((scope!==slug&&scope!=='*')||typeof values?.[key]!=='string')continue;$(selector).each((_,node)=>$(node).text(values[key]).attr('data-sh-cms-copy',key));}for(const [scope,key,selector] of [...SERVER_TEXT_NODES,["*","appointmentSubmit","#v67-book-submit"]]){if((scope!==slug&&scope!=='*')||typeof values?.[key]!=='string')continue;$(selector).each((_,node)=>{$(node).attr('data-sh-cms-copy',key);const direct=(node.children||[]).filter(n=>n.type==='text');if(direct.length){direct[0].data=values[key];for(const n of direct.slice(1))n.data='';}else $(node).prepend($('<span>').text(values[key]));});}}
