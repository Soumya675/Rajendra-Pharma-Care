import { 
  Doctor, 
  Clinic, 
  Pharmacy, 
  MedicineProduct, 
  DiagnosticTest, 
  UserProfile, 
  N8nWorkflowDefinition, 
  ApiIntegrationItem,
  AppointmentSlot
} from '../types';
import { PRODUCT_IMAGES } from '../assets/productImages';

// The single authentic centre based on the official business location
export const rajendraPharmaCareCentre: Pharmacy = {
  id: 'rajendra-pharma-care-main',
  name: 'Rajendra Pharma Care',
  type: 'Rajendra Pharma Store',
  address: 'Plot No-216, Street Number 6, E-Block, Saheed Nagar',
  city: 'Bhubaneswar, Khordha, Odisha',
  pincode: '751007',
  phone: '+91 8455087117 / +91 7008269332',
  email: 'rajendrapharmacare@gmail.com',
  image: '/assets/aistudio/image_f766025b.png',
  workingHours: '08:00 AM - 10:00 PM (Monday to Sunday, Open All Days)',
  coordinates: { lat: 20.2961, lng: 85.8456 }, // Saheed Nagar, Bhubaneswar - 751007
  services: [
    'FREE Home Delivery of Medicines & Products',
    'Wide Range of Prescription & OTC Medicines',
    'Medical & Surgical Store',
    'Up to 20% Discount on All Medicines & Products',
    'Registered Pharmacist Health & Medicine Consultant',
    'Healthcare Essentials, Devices & Baby Care'
  ],
  hasHomeDelivery: true,
  rating: 4.9,
  is24x7: false, // 8:00 AM - 10:00 PM all days
  licenseNumber: 'OD-BBS-SAHEED-NAGAR-2022',
};

export const initialPharmacies: Pharmacy[] = [rajendraPharmaCareCentre];

// Single authentic store & pharmacist consultation desk at Saheed Nagar
export const rajendraPharmaCareClinic: Clinic = {
  id: 'rajendra-clinic-chamber',
  name: 'Rajendra Pharma Care - Pharmacist Consultation Desk',
  tagline: 'Free Home Delivery & Healthcare Product Guidance',
  address: 'Plot No-216, Street Number 6, E-Block, Saheed Nagar',
  city: 'Bhubaneswar, Khordha, Odisha',
  landmark: 'Street Number 6, E-Block, Saheed Nagar',
  pincode: '751007',
  phone: '+91 8455087117 / 7008269332',
  email: 'rajendrapharmacare@gmail.com',
  image: '/assets/aistudio/image_f766025b.png',
  workingHours: '08:00 AM - 10:00 PM (Monday to Sunday, Open All Days)',
  coordinates: { lat: 20.2961, lng: 85.8456 },
  services: [
    'Free Doorstep Home Delivery (₹0 Charge)',
    'Registered Pharmacist Dosage & Prescription Guidance',
    'Diabetes & BP Device Setup Advice',
    'Surgical Dressings & Wound-Care Advisory',
    'Up to 20% Everyday Savings on MRP'
  ],
  doctorIds: [],
  isPartner: false,
};

export const initialClinics: Clinic[] = [rajendraPharmaCareClinic];

const generateSlots = (docId: string): AppointmentSlot[] => {
  const dates = ['2026-11-05', '2026-11-06', '2026-11-07', '2026-11-08'];
  const times = ['09:30 AM', '10:15 AM', '11:00 AM', '11:45 AM', '05:00 PM', '05:45 PM', '06:30 PM', '07:15 PM', '08:00 PM'];
  const slots: AppointmentSlot[] = [];

  let count = 0;
  dates.forEach((date, dIdx) => {
    times.forEach((time, tIdx) => {
      count++;
      const isBooked = (dIdx === 0 && (tIdx === 1 || tIdx === 4));
      slots.push({
        id: `slot-${docId}-${date}-${count}`,
        doctorId: docId,
        date,
        time,
        isBooked,
        bookedByPatientId: isBooked ? 'patient-mock' : undefined
      });
    });
  });

  return slots;
};

export const initialDoctors: Doctor[] = [];

// Medicines with real up to 20% discount as promised on the pamphlet
export const initialMedicines: MedicineProduct[] = [
  {
    id: 'med-1',
    name: 'Dolo 650 Tablet',
    genericComposition: 'Paracetamol (650mg)',
    brandManufacturer: 'Micro Labs Ltd',
    category: 'Tablets',
    form: 'Oral Tablet',
    packaging: 'Strip of 15 Tablets',
    mrp: 35.00,
    price: 28.00,
    requiresPrescription: false,
    description: 'Fast-acting fever and headache relief. Available with free home delivery from Rajendra Pharma Care Saheed Nagar.',
    dosageGuidelines: '1 tablet every 6 hours as needed or as advised by your pharmacist or valid prescription.',
    image: PRODUCT_IMAGES.tablets,
    inStock: true,
    totalStockQuantity: 350,
    minThreshold: 40,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 350, status: 'In Stock' }
    ]
  },
  {
    id: 'med-2',
    name: 'Augmentin 625 Duo Tablet',
    genericComposition: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
    brandManufacturer: 'GlaxoSmithKline Pharmaceuticals Ltd',
    category: 'Tablets',
    form: 'Film-coated Tablet',
    packaging: 'Strip of 10 Tablets',
    mrp: 228.00,
    price: 182.40,
    requiresPrescription: true,
    description: 'Broad-spectrum antibiotic formulation dispensed on valid prescription with free doorstep delivery.',
    dosageGuidelines: 'Strictly as per valid prescription; pharmacist reviews full course instructions.',
    image: PRODUCT_IMAGES.tablets,
    inStock: true,
    totalStockQuantity: 140,
    minThreshold: 20,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 140, status: 'In Stock' }
    ]
  },
  {
    id: 'med-3',
    name: 'Pan-D Capsule',
    genericComposition: 'Pantoprazole (40mg) + Domperidone (30mg SR)',
    brandManufacturer: 'Alkem Laboratories Ltd',
    category: 'Capsules',
    form: 'Sustained Release Capsule',
    packaging: 'Strip of 15 Capsules',
    mrp: 210.00,
    price: 168.00,
    requiresPrescription: true,
    description: 'Daily acidity, heartburn, and gastric reflux relief capsule with 20% savings and ₹0 delivery.',
    dosageGuidelines: '1 capsule empty stomach in the morning 30 minutes before breakfast.',
    image: PRODUCT_IMAGES.capsules,
    inStock: true,
    totalStockQuantity: 220,
    minThreshold: 30,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 220, status: 'In Stock' }
    ]
  },
  {
    id: 'med-4',
    name: 'Glycomet-GP 1 Tablet',
    genericComposition: 'Metformin (500mg SR) + Glimepiride (1mg)',
    brandManufacturer: 'USV Pvt Ltd',
    category: 'Tablets',
    form: 'Sustained Release Tablet',
    packaging: 'Strip of 15 Tablets',
    mrp: 125.00,
    price: 100.00,
    requiresPrescription: true,
    description: 'Regular monthly diabetes management medication with free recurring doorstep refills across Bhubaneswar.',
    dosageGuidelines: 'Take with breakfast or major meal; consult our pharmacist for monthly refill reminders.',
    image: PRODUCT_IMAGES.tablets,
    inStock: true,
    totalStockQuantity: 180,
    minThreshold: 25,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 180, status: 'In Stock' }
    ]
  },
  {
    id: 'med-5',
    name: 'Telma 40 Tablet',
    genericComposition: 'Telmisartan (40mg)',
    brandManufacturer: 'Glenmark Pharmaceuticals',
    category: 'Tablets',
    form: 'Tablet',
    packaging: 'Strip of 30 Tablets',
    mrp: 275.00,
    price: 220.00,
    requiresPrescription: true,
    description: 'Blood pressure control medication available in 30-tablet monthly packs with 20% discount and free home delivery.',
    dosageGuidelines: '1 tablet once daily at the same time each day as prescribed.',
    image: PRODUCT_IMAGES.tablets,
    inStock: true,
    totalStockQuantity: 150,
    minThreshold: 25,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 150, status: 'In Stock' }
    ]
  },
  {
    id: 'med-6',
    name: 'Ascoril D Plus Cough Syrup',
    genericComposition: 'Dextromethorphan + Phenylephrine + Chlorpheniramine',
    brandManufacturer: 'Glenmark Pharmaceuticals',
    category: 'Syrups',
    form: 'Syrup 100ml',
    packaging: 'Bottle of 100 ml',
    mrp: 129.00,
    price: 103.20,
    requiresPrescription: false,
    description: 'Soothing cough syrup for dry and allergic coughs, packed safely for free doorstep delivery.',
    dosageGuidelines: '5ml to 10ml thrice daily using measuring cap; confirm adult/child dosage with our consultant.',
    image: PRODUCT_IMAGES.syrup,
    inStock: true,
    totalStockQuantity: 95,
    minThreshold: 15,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 95, status: 'In Stock' }
    ]
  },
  {
    id: 'med-7',
    name: 'Becosules Z Capsules',
    genericComposition: 'Vitamin B-Complex Forte + Vitamin C + Zinc',
    brandManufacturer: 'Pfizer Ltd',
    category: 'Capsules',
    form: 'Capsule',
    packaging: 'Strip of 20 Capsules',
    mrp: 58.00,
    price: 46.40,
    requiresPrescription: false,
    description: 'Daily multivitamin and immunity support capsules delivered free to your home across Bhubaneswar.',
    dosageGuidelines: '1 capsule daily after food with water.',
    image: PRODUCT_IMAGES.capsules,
    inStock: true,
    totalStockQuantity: 280,
    minThreshold: 35,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 280, status: 'In Stock' }
    ]
  },
  {
    id: 'med-8',
    name: 'Surgical Gauze, Cotton & Bandage Kit',
    genericComposition: 'Sterile Surgical Dressings & Antiseptic Bandages',
    brandManufacturer: 'Rajendra Surgical Essentials',
    category: 'Medical Supplies',
    form: 'Surgical Dressings Kit',
    packaging: 'Comprehensive First Aid Pack',
    mrp: 180.00,
    price: 144.00,
    requiresPrescription: false,
    description: 'Sterile absorbent cotton, gauze rolls, micropore tape, and dressing supplies delivered free to your home.',
    dosageGuidelines: 'Ask our healthcare product consultant for wound-dressing hygiene guidance.',
    image: PRODUCT_IMAGES.surgicalKit,
    inStock: true,
    totalStockQuantity: 110,
    minThreshold: 20,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 110, status: 'In Stock' }
    ]
  },
  {
    id: 'med-9',
    name: 'Accu-Chek Active 50 Test Strips',
    genericComposition: 'Blood Glucose Test Strips',
    brandManufacturer: 'Roche Diabetes Care',
    category: 'Healthcare Products',
    form: 'Glucose Strips',
    packaging: 'Vial of 50 Strips',
    mrp: 1049.00,
    price: 839.20,
    requiresPrescription: false,
    description: 'Genuine batch-verified blood glucose test strips with up to 20% off and ₹0 home delivery.',
    dosageGuidelines: 'Store vial tightly capped; our care consultant can assist with glucometer calibration.',
    image: PRODUCT_IMAGES.surgicalKit,
    inStock: true,
    totalStockQuantity: 45,
    minThreshold: 10,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 45, status: 'In Stock' }
    ]
  },
  {
    id: 'med-10',
    name: 'Digital BP Monitor (Upper Arm)',
    genericComposition: 'Automatic Blood Pressure & Pulse Monitor',
    brandManufacturer: 'Omron / Dr. Morepen',
    category: 'Medical Supplies',
    form: 'Electronic Device with Cuff',
    packaging: '1 Device with Warranty',
    mrp: 1950.00,
    price: 1560.00,
    requiresPrescription: false,
    description: 'Clinically validated digital blood pressure monitor with complimentary consultant setup advice and free home delivery.',
    dosageGuidelines: 'Includes guided home cuff placement instructions from our care consultant.',
    image: PRODUCT_IMAGES.surgicalKit,
    inStock: true,
    totalStockQuantity: 18,
    minThreshold: 5,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 18, status: 'In Stock' }
    ]
  },
  {
    id: 'med-11',
    name: 'Cold-Chain Insulin Pen & Sterile Care Pack',
    genericComposition: 'Insulin Lispro / Glargine Prefilled Pen (100 IU/ml)',
    brandManufacturer: 'Sanofi / Novo Nordisk',
    category: 'Injections',
    form: 'Prefilled Injection Pen',
    packaging: '1 Cold-Pack Insulated Pen',
    mrp: 720.00,
    price: 576.00,
    requiresPrescription: true,
    description: 'Temperature-protected refrigerated insulin pen delivered free in insulated cold-pack across Bhubaneswar.',
    dosageGuidelines: 'Dispensed on valid prescription; store refrigerated (2°C–8°C).',
    image: PRODUCT_IMAGES.insulinInjection,
    inStock: true,
    totalStockQuantity: 32,
    minThreshold: 8,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 32, status: 'In Stock' }
    ]
  },
  {
    id: 'med-12',
    name: 'Asthma Metered Inhaler & Sterile Eye Drops',
    genericComposition: 'Budesonide / Salbutamol Inhaler + Lubricating Eye Drops',
    brandManufacturer: 'Cipla / Allergan',
    category: 'Drops & Inhalers',
    form: 'MDI Inhaler & 10ml Dropper',
    packaging: '200-Dose Inhaler / 10ml Drop Bottle',
    mrp: 390.00,
    price: 312.00,
    requiresPrescription: true,
    description: 'Respiratory metered-dose inhalers, respules, and sterile ophthalmic/nasal drops available with free doorstep delivery.',
    dosageGuidelines: 'Ask our pharmacist consultant for inhaler spacer & eye drop hygiene tips.',
    image: PRODUCT_IMAGES.dropsInhaler,
    inStock: true,
    totalStockQuantity: 64,
    minThreshold: 12,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 64, status: 'In Stock' }
    ]
  },
  {
    id: 'med-13',
    name: 'Vitality Multivitamin & Gentle Baby Care Pack',
    genericComposition: 'Daily Multivitamins, Calcium + Sensitive Baby Lotion',
    brandManufacturer: 'Rajendra Wellness & Baby Care',
    category: 'Baby & Nutrition',
    form: '60 Capsules + 200ml Lotion',
    packaging: 'Family Wellness Combo',
    mrp: 680.00,
    price: 544.00,
    requiresPrescription: false,
    description: 'Pediatric baby skincare, infant nutrition supplements, and family multivitamins delivered free across Saheed Nagar & Bhubaneswar.',
    dosageGuidelines: 'Safe daily wellness support for mothers, infants, and seniors.',
    image: PRODUCT_IMAGES.babyNutrition,
    inStock: true,
    totalStockQuantity: 75,
    minThreshold: 15,
    pharmacyStocks: [
      { pharmacyId: 'rajendra-pharma-care-main', pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)', quantity: 75, status: 'In Stock' }
    ]
  }
];

// Exact pathological diagnostic tests listed directly on Rajendra Pharma Care pamphlet!
export const initialDiagnosticTests: DiagnosticTest[] = [
  {
    id: 'dx-cbc',
    testName: 'Complete Blood Count (CBC) with ESR',
    category: 'Blood Test',
    code: 'RPC-CBC',
    mrp: 350,
    price: 280, // 20% off
    turnaroundTime: 'Same Day (Within 4-6 Hours)',
    fastingRequired: false,
    sampleType: 'Whole Blood (EDTA)',
    description: 'As listed on Rajendra Pharma Care service board: Complete Hemogram, Platelet Count, RBC, WBC, Hemoglobin, ESR.',
    parametersCount: 22,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-sugar',
    testName: 'Blood Sugar Fasting & PP (Post-Prandial)',
    category: 'Blood Test',
    code: 'RPC-GLU',
    mrp: 150,
    price: 120, // 20% off
    turnaroundTime: 'Within 2 Hours',
    fastingRequired: true,
    fastingHours: 10,
    sampleType: 'Fluoride Plasma',
    description: 'Gold-standard glucose test for diabetes screening and monitoring.',
    parametersCount: 2,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-hba1c',
    testName: 'HbA1c (Glycosylated Hemoglobin)',
    category: 'Blood Test',
    code: 'RPC-HBA1C',
    mrp: 500,
    price: 400, // 20% off
    turnaroundTime: 'Within 4 Hours',
    fastingRequired: false,
    sampleType: 'Whole Blood (EDTA)',
    description: '3-Month average blood sugar level measurement by HPLC method.',
    parametersCount: 2,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-lipid',
    testName: 'Lipid Profile (Complete Heart Health)',
    category: 'Cardiology',
    code: 'RPC-LIP',
    mrp: 650,
    price: 520, // 20% off
    turnaroundTime: 'Within 6 Hours',
    fastingRequired: true,
    fastingHours: 12,
    sampleType: 'Serum',
    description: 'Cholesterol Total, HDL, LDL, Triglycerides, VLDL, and Cardiac Risk Ratio.',
    parametersCount: 8,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-lft',
    testName: 'Liver Function Test (LFT)',
    category: 'Pathology',
    code: 'RPC-LFT',
    mrp: 600,
    price: 480, // 20% off
    turnaroundTime: 'Within 6 Hours',
    fastingRequired: true,
    fastingHours: 8,
    sampleType: 'Serum',
    description: 'Bilirubin (Total, Direct, Indirect), SGOT/AST, SGPT/ALT, Alk Phosphatase, Total Protein, Albumin/Globulin.',
    parametersCount: 11,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-kft',
    testName: 'Kidney Function Test (KFT / RFT)',
    category: 'Pathology',
    code: 'RPC-KFT',
    mrp: 600,
    price: 480, // 20% off
    turnaroundTime: 'Within 6 Hours',
    fastingRequired: true,
    fastingHours: 8,
    sampleType: 'Serum',
    description: 'Blood Urea, Serum Creatinine, Uric Acid, Calcium, and Serum Electrolytes (Sodium, Potassium).',
    parametersCount: 8,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-thyroid',
    testName: 'Thyroid Profile Total (T3, T4, TSH)',
    category: 'Pathology',
    code: 'RPC-THY',
    mrp: 550,
    price: 440, // 20% off
    turnaroundTime: 'Within 6 Hours',
    fastingRequired: false,
    sampleType: 'Serum',
    description: 'Thyroid gland hormone evaluation for Hypothyroidism and Hyperthyroidism.',
    parametersCount: 3,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-vitd',
    testName: 'Calcium & Vitamin D3 Profile',
    category: 'Full Body Packages',
    code: 'RPC-VITD',
    mrp: 1200,
    price: 960, // 20% off
    turnaroundTime: 'Within 12 Hours',
    fastingRequired: false,
    sampleType: 'Serum',
    description: 'Bone density, muscle weakness, calcium and Vitamin D 25-hydroxy assessment.',
    parametersCount: 2,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-dengue',
    testName: 'Dengue NS1 Antigen & Antibody (IgM, IgG)',
    category: 'Blood Test',
    code: 'RPC-DENGUE',
    mrp: 800,
    price: 640, // 20% off
    turnaroundTime: 'Within 3 Hours (Urgent Fever)',
    fastingRequired: false,
    sampleType: 'Serum',
    description: 'Immediate detection of Dengue viral infection during acute fever.',
    parametersCount: 3,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-widal',
    testName: 'Widal Test & Malarial Antigen (Card)',
    category: 'Blood Test',
    code: 'RPC-FEVER',
    mrp: 400,
    price: 320, // 20% off
    turnaroundTime: 'Within 2 Hours',
    fastingRequired: false,
    sampleType: 'Serum / Whole Blood',
    description: 'Rapid diagnostic screening for Typhoid (Enteric Fever) and Malaria (Pf/Pv).',
    parametersCount: 2,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  },
  {
    id: 'dx-urine',
    testName: 'Urine Routine & Microscopic Examination',
    category: 'Pathology',
    code: 'RPC-URINE',
    mrp: 150,
    price: 120, // 20% off
    turnaroundTime: 'Within 2 Hours',
    fastingRequired: false,
    sampleType: 'Clean Catch Midstream Urine',
    description: 'Detects urinary tract infections (UTI), proteinuria, pus cells, sugar, and kidney crystal deposits.',
    parametersCount: 15,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: false,
  },
  {
    id: 'dx-fullbody',
    testName: 'Rajendra Care Swasthya Comprehensive Health Package',
    category: 'Full Body Packages',
    code: 'RPC-FULL-BODY',
    mrp: 2499,
    price: 1999, // 20% discount package
    turnaroundTime: 'Within 18 Hours',
    fastingRequired: true,
    fastingHours: 10,
    sampleType: 'Blood & Urine',
    description: 'All-inclusive 68-parameter check: CBC, Sugar Fasting, HbA1c, Lipid Profile, LFT, KFT, Thyroid (TSH), Urine Routine, and Calcium.',
    parametersCount: 68,
    homeCollectionAvailable: true,
    homeCollectionCharge: 0,
    popular: true,
  }
];

export const initialCurrentUser: UserProfile = {
  id: 'usr-patient-1',
  name: 'Soumya Ranjan Parida',
  email: 'soumya.parida2022@gift.edu.in',
  phone: '+91 8455087117',
  role: 'PATIENT',
  city: 'Saheed Nagar, Bhubaneswar',
  address: 'Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007',
  bloodGroup: 'O+',
  emergencyContact: '+91 7008269332',
  createdAt: '2026-01-10T10:00:00Z',
};

export const initialN8nWorkflows: N8nWorkflowDefinition[] = [
  {
    id: 'wf-1',
    workflowNumber: 1,
    name: 'Appointment Confirmation (Email & WhatsApp)',
    description: 'Triggers when a doctor consultation is booked at Rajendra Pharma Care chamber. Sends branded confirmation and Google Maps directions to Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar.',
    triggerEvent: 'appointment.confirmed',
    actionList: ['Supabase DB Trigger', 'Format Receipt', 'Send WhatsApp via 8455087117', 'Update Patient Dashboard'],
    status: 'Active',
    lastTriggered: '10 minutes ago',
    totalExecutions: 842,
    workflowJson: {
      name: 'RPC_01_Appointment_Confirmation_SaheedNagar',
      nodes: [
        { name: 'Webhook_Booking_Confirmed', type: 'n8n-nodes-base.webhook', parameters: { path: 'rpc-appointment-confirmed', httpMethod: 'POST' } },
        { name: 'Send_WhatsApp_SaheedNagar', type: 'n8n-nodes-base.httpRequest', parameters: { method: 'POST', url: 'https://graph.facebook.com/v19.0/messages' } },
      ]
    }
  },
  {
    id: 'wf-2',
    workflowNumber: 2,
    name: 'Home Delivery Order Dispatch & WhatsApp Notification',
    description: 'Alerts Rajendra Pharma Care delivery rider for home medicine delivery in Saheed Nagar and Bhubaneswar with delivery address & prescription copy.',
    triggerEvent: 'order.dispatched',
    actionList: ['Order Validated', 'Print Thermal Slip', 'Dispatch WhatsApp alert to customer', 'Update Stock in DB'],
    status: 'Active',
    lastTriggered: '25 minutes ago',
    totalExecutions: 418,
    workflowJson: { name: 'RPC_02_Home_Delivery_Dispatch', nodes: [] }
  },
  {
    id: 'wf-3',
    workflowNumber: 3,
    name: 'Pathology Lab Sample Collection Alert',
    description: 'Dispatches technician for home sample collection in Saheed Nagar/Bhubaneswar and notifies Rajendra Pharma Care lab counter.',
    triggerEvent: 'diagnostic.booked',
    actionList: ['Check Fasting Requirement', 'Assign Lab Technician', 'Send Confirmation SMS to Patient'],
    status: 'Active',
    lastTriggered: '1 hour ago',
    totalExecutions: 190,
    workflowJson: { name: 'RPC_03_Pathology_Collection', nodes: [] }
  },
  {
    id: 'wf-4',
    workflowNumber: 4,
    name: 'Prescription Enquiry AI Review for Pharmacist',
    description: 'Uses Google Gemini to parse customer uploaded prescription images and check 20% discounted price and stock at Rajendra Pharma Care.',
    triggerEvent: 'prescription.uploaded',
    actionList: ['Gemini OCR Analysis', 'Check Medicine Stock', 'Notify Pharmacist on WhatsApp (8455087117)'],
    status: 'Active',
    lastTriggered: '30 minutes ago',
    totalExecutions: 520,
    workflowJson: { name: 'RPC_04_Prescription_OCR_Review', nodes: [] }
  }
];

export const initialApiIntegrations: ApiIntegrationItem[] = [
  {
    id: 'api-gemini',
    provider: 'Google Gemini AI (3.8 Flash)',
    category: 'AI',
    description: 'Rajendra Pharma Care AI Assistant: Medicine availability, visiting doctor timings, diagnostic packages, and multilingual support in Odia, Hindi, English.',
    isConnected: true,
    status: 'Operational',
    keyMasked: 'AIzaSy********************ServerEnv',
    docsUrl: 'https://ai.google.dev/gemini-api/docs',
    lastTested: 'Just now',
    latencyMs: 140,
  },
  {
    id: 'api-razorpay',
    provider: 'Razorpay Payment Gateway (UPI / QR / Cards)',
    category: 'Payment',
    description: 'Unified online payments for doctor consultation fee, diagnostic test bookings, and home medicine deliveries with 20% discount calculations.',
    isConnected: true,
    status: 'Operational',
    keyMasked: 'rzp_test_********************',
    docsUrl: 'https://razorpay.com/docs/api',
    lastTested: '5 minutes ago',
    latencyMs: 190,
  },
  {
    id: 'api-maps',
    provider: 'Google Maps Platform',
    category: 'Maps',
    description: 'Accurate directions to Rajendra Pharma Care, Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007.',
    isConnected: true,
    status: 'Operational',
    keyMasked: 'AIzaSy********************MapsKey',
    docsUrl: 'https://developers.google.com/maps',
    lastTested: '10 minutes ago',
    latencyMs: 95,
  },
  {
    id: 'api-whatsapp',
    provider: 'WhatsApp Business (8455087117 / 7008269332)',
    category: 'Messaging',
    description: 'Direct prescription orders, digital appointment passes, and pathological test report deliveries via WhatsApp.',
    isConnected: true,
    status: 'Operational',
    keyMasked: 'EAABw********************Token',
    docsUrl: 'https://developers.facebook.com/docs/whatsapp',
    lastTested: '15 minutes ago',
    latencyMs: 180,
  }
];
