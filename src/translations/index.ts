import { LanguageCode } from '../types';

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  locationLine: string;
  discountOffer: string;
  nav: {
    home: string;
    products: string;
    enquiry: string;
    consultant: string;
    freeDelivery: string;
    about: string;
  };
  hero: {
    title: string;
    description: string;
    searchPlaceholder: string;
    searchBtn: string;
    ctaProducts: string;
    ctaConsultant: string;
  };
  aiAssistant: {
    title: string;
    subtitle: string;
    welcomeMsg: string;
    inputPlaceholder: string;
    disclaimer: string;
    voiceActive: string;
    voiceStart: string;
  };
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandName: "RAJENDRA PHARMA CARE",
    tagline: "Free Home Delivery · Medicines & Healthcare Products",
    locationLine: "Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007",
    discountOffer: "Free Home Delivery + Up to 20% Discount on All Medicines & Products",
    nav: {
      home: "Home",
      products: "Products",
      enquiry: "Enquiry",
      consultant: "Consultant",
      freeDelivery: "Free Delivery",
      about: "About",
    },
    hero: {
      title: "Free Home Delivery of Genuine Medicines & Care Products",
      description: "Order genuine prescription medicines, surgical supplies, and daily wellness essentials from Rajendra Pharma Care in Saheed Nagar, Bhubaneswar—delivered free to your doorstep with up to 20% everyday savings.",
      searchPlaceholder: "Search medicines, surgical items, vitamins, or care devices...",
      searchBtn: "Search",
      ctaProducts: "Browse Medicines & Products",
      ctaConsultant: "Ask a Care Consultant",
    },
    aiAssistant: {
      title: "Rajendra Care Consultant",
      subtitle: "Free home delivery, product guidance & store enquiry",
      welcomeMsg: "Namaskar! Welcome to Rajendra Pharma Care (Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar 751007). We provide FREE home delivery on all medicines, surgical supplies, and healthcare products with up to 20% discount. How can our care consultant help you today?",
      inputPlaceholder: "Ask about medicines, product usage, or free home delivery...",
      disclaimer: "Pharmacist guidance only. Follow your valid prescription for Rx medications.",
      voiceActive: "Listening... speak your query",
      voiceStart: "Voice",
    },
  },
  hi: {
    brandName: "राजेन्द्र फार्मा केयर",
    tagline: "मुफ़्त होम डिलीवरी · दवाएं और हेल्थकेयर प्रोडक्ट्स",
    locationLine: "प्लॉट नं-216, स्ट्रीट नंबर 6, ई-ब्लॉक, शहीद नगर, भुवनेश्वर, ओडिशा 751007",
    discountOffer: "मुफ़्त होम डिलीवरी + सभी दवाओं और उत्पादों पर 20% तक की छूट",
    nav: {
      home: "होम",
      products: "प्रोडक्ट्स",
      enquiry: "दवा पूछताछ",
      consultant: "कंसल्टेंट",
      freeDelivery: "फ्री डिलीवरी",
      about: "स्टोर",
    },
    hero: {
      title: "असली दवाओं और हेल्थकेयर उत्पादों की मुफ़्त होम डिलीवरी",
      description: "राजेन्द्र फार्मा केयर, शहीद नगर (भुवनेश्वर) से असली दवाएं, सर्जिकल सामान और हेल्थकेयर उत्पाद ऑर्डर करें — 20% तक की छूट और बिल्कुल मुफ़्त होम डिलीवरी के साथ।",
      searchPlaceholder: "दवाएं, सर्जिकल सामान या हेल्थकेयर प्रोडक्ट्स खोजें...",
      searchBtn: "खोजें",
      ctaProducts: "प्रोडक्ट्स देखें और ऑर्डर करें",
      ctaConsultant: "कंसल्टेंट से सलाह लें",
    },
    aiAssistant: {
      title: "राजेन्द्र केयर कंसल्टेंट",
      subtitle: "फ्री होम डिलीवरी और दवा मार्गदर्शन",
      welcomeMsg: "नमस्कार! राजेन्द्र फार्मा केयर (प्लॉट नं-216, स्ट्रीट नंबर 6, ई-ब्लॉक, शहीद नगर, भुवनेश्वर) में आपका स्वागत है। हम सभी दवाओं और हेल्थकेयर उत्पादों पर मुफ़्त होम डिलीवरी और 20% तक की छूट देते हैं। बताइए, मैं आपकी क्या मदद कर सकता हूँ?",
      inputPlaceholder: "दवा, प्रोडक्ट या फ्री होम डिलीवरी के बारे में पूछें...",
      disclaimer: "फार्मासिस्ट मार्गदर्शन। प्रिस्क्रिप्शन दवाओं के लिए मान्य पर्चा आवश्यक है।",
      voiceActive: "सुन रहे हैं... बोलिए",
      voiceStart: "वॉइस",
    },
  },
  or: {
    brandName: "ରାଜେନ୍ଦ୍ର ଫାର୍ମା କେୟାର୍",
    tagline: "ମାଗଣା ହୋମ୍ ଡେଲିଭରି · ଔଷଧ ଏବଂ ହେଲ୍ଥକେୟାର୍ ସାମଗ୍ରୀ",
    locationLine: "ପ୍ଲଟ୍ ନଂ-୨୧୬, ଷ୍ଟ୍ରିଟ୍ ନମ୍ବର ୬, ଇ-ବ୍ଲକ୍, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା ୭୫୧୦୦୭",
    discountOffer: "ମାଗଣା ହୋମ୍ ଡେଲିଭରି + ସମସ୍ତ ଔଷଧ ଓ ସାମଗ୍ରୀ ଉପରେ ୨୦% ପର୍ଯ୍ୟନ୍ତ ରିହାତି",
    nav: {
      home: "ହୋମ୍",
      products: "ପ୍ରଡକ୍ଟସ୍",
      enquiry: "ଔଷଧ ପଚାର",
      consultant: "ପରାମର୍ଶଦାତା",
      freeDelivery: "ଫ୍ରି ଡେଲିଭରି",
      about: "ଷ୍ଟୋର୍",
    },
    hero: {
      title: "ଅସଲି ଔଷଧ ଏବଂ ହେଲ୍ଥକେୟାର୍ ସାମଗ୍ରୀର ମାଗଣା ହୋମ୍ ଡେଲିଭରି",
      description: "ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର ସ୍ଥିତ ରାଜେନ୍ଦ୍ର ଫାର୍ମା କେୟାରରୁ ଅସଲି ଔଷଧ, ସର୍ଜିକାଲ୍ ଓ ସ୍ୱାସ୍ଥ୍ୟ ସାମଗ୍ରୀ ଅର୍ଡର କରନ୍ତୁ — ୨୦% ପର୍ଯ୍ୟନ୍ତ ରିହାତି ଏବଂ ସମ୍ପୂର୍ଣ୍ଣ ମାଗଣା ହୋମ୍ ଡେଲିଭରି ସହିତ।",
      searchPlaceholder: "ଔଷଧ, ସର୍ଜିକାଲ୍ ସାମଗ୍ରୀ ବା ପ୍ରଡକ୍ଟ ଖୋଜନ୍ତୁ...",
      searchBtn: "ସନ୍ଧାନ",
      ctaProducts: "ପ୍ରଡକ୍ଟ ଦେଖନ୍ତୁ",
      ctaConsultant: "ପରାମର୍ଶ ନିଅନ୍ତୁ",
    },
    aiAssistant: {
      title: "ରାଜେନ୍ଦ୍ର କେୟାର୍ କନସଲଟାଣ୍ଟ",
      subtitle: "ମାଗଣା ହୋମ୍ ଡେଲିଭରି ଏବଂ ଔଷଧ ସହାୟତା",
      welcomeMsg: "ନମସ୍କାର! ରାଜେନ୍ଦ୍ର ଫାର୍ମା କେୟାର୍ (ପ୍ଲଟ୍ ନଂ-୨୧୬, ଷ୍ଟ୍ରିଟ୍ ନମ୍ବର ୬, ଇ-ବ୍ଲକ୍, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର) କୁ ସ୍ୱାଗତ। ଏଠାରେ ସମସ୍ତ ଔଷଧ ଓ ହେଲ୍ଥକେୟାର୍ ସାମଗ୍ରୀ ଉପରେ ମାଗଣା ହୋମ୍ ଡେଲିଭରି ଏବଂ ୨୦% ପର୍ଯ୍ୟନ୍ତ ରିହାତି ଉପଲବ୍ଧ।",
      inputPlaceholder: "ଔଷଧ ବା ମାଗଣା ହୋମ୍ ଡେଲିଭରି ବିଷୟରେ ପଚାରନ୍ତୁ...",
      disclaimer: "କେବଳ ଫାର୍ମାସିଷ୍ଟ ସୂଚନା। ପ୍ରେସକ୍ରିପସନ୍ ଔଷଧ ପାଇଁ ବୈଧ ପ୍ରେସକ୍ରିପସନ୍ ଆବଶ୍ୟକ।",
      voiceActive: "ଶୁଣୁଛି... କୁହନ୍ତୁ",
      voiceStart: "ଭଏସ୍",
    },
  },
};
