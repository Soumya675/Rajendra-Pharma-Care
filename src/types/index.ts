export type UserRole = 
  | 'SUPER_ADMIN' 
  | 'ADMIN' 
  | 'STAFF' 
  | 'DOCTOR' 
  | 'PHARMACY_OWNER' 
  | 'CLINIC_MANAGER' 
  | 'DIAGNOSTIC_PARTNER' 
  | 'PATIENT';

export type LanguageCode = 'en' | 'hi' | 'or';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  city?: string;
  address?: string;
  bloodGroup?: string;
  emergencyContact?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  userId: string;
  name: string;
  avatarUrl: string;
  specialization: string;
  subSpecialty?: string;
  qualification: string;
  registrationNumber: string;
  councilName: string;
  experienceYears: number;
  consultationFee: number;
  languages: string[];
  bio: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  clinicId: string;
  clinicName: string;
  clinicAddress: string;
  city: string;
  availableDays: string[];
  workingHours: string;
  slotDurationMinutes: number;
  slots: AppointmentSlot[];
}

export interface AppointmentSlot {
  id: string;
  doctorId: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "09:30 AM"
  isBooked: boolean;
  bookedByPatientId?: string;
}

export type AppointmentStatus = 
  | 'Pending' 
  | 'Payment Pending' 
  | 'Confirmed' 
  | 'Checked In' 
  | 'Completed' 
  | 'Cancelled' 
  | 'No Show' 
  | 'Refund Pending' 
  | 'Refunded';

export interface Appointment {
  id: string;
  appointmentNumber: string; // e.g. RP-APT-2026-891
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  patientAge?: number;
  patientGender?: 'Male' | 'Female' | 'Other';
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  doctorAvatarUrl: string;
  clinicId: string;
  clinicName: string;
  clinicAddress: string;
  city: string;
  date: string;
  time: string;
  consultationFee: number;
  gstAmount: number;
  totalAmount: number;
  status: AppointmentStatus;
  paymentStatus: 'Paid' | 'Unpaid' | 'Refunded';
  paymentId?: string;
  symptoms?: string;
  appointmentType: 'In-Clinic' | 'Video Consultation';
  createdAt: string;
  notes?: string;
}

export interface Clinic {
  id: string;
  name: string;
  tagline?: string;
  address: string;
  city: string;
  landmark?: string;
  pincode: string;
  phone: string;
  email: string;
  image: string;
  workingHours: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  services: string[];
  doctorIds: string[];
  isPartner: boolean;
}

export interface Pharmacy {
  id: string;
  name: string;
  type: 'Rajendra Pharma Store' | 'Partner Pharmacy';
  address: string;
  city: string;
  pincode: string;
  phone: string;
  email: string;
  image: string;
  workingHours: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  services: string[];
  hasHomeDelivery: boolean;
  rating: number;
  is24x7: boolean;
  licenseNumber: string;
}

export interface MedicineProduct {
  id: string;
  name: string;
  genericComposition: string;
  brandManufacturer: string;
  category:
    | 'Tablets'
    | 'Capsules'
    | 'Syrups'
    | 'Injections'
    | 'Drops & Inhalers'
    | 'Baby & Nutrition'
    | 'Healthcare Products'
    | 'Medical Supplies';
  form: string;
  packaging: string;
  price: number;
  mrp: number;
  requiresPrescription: boolean;
  description: string;
  dosageGuidelines?: string;
  sideEffects?: string;
  image: string;
  inStock: boolean;
  totalStockQuantity: number;
  minThreshold: number;
  pharmacyStocks: {
    pharmacyId: string;
    pharmacyName: string;
    quantity: number;
    status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  }[];
}

export interface DiagnosticTest {
  id: string;
  testName: string;
  category: 'Blood Test' | 'Radiology' | 'Pathology' | 'Cardiology' | 'Full Body Packages';
  code: string;
  price: number;
  mrp: number;
  turnaroundTime: string; // e.g. "Within 12 Hours"
  fastingRequired: boolean;
  fastingHours?: number;
  sampleType: string;
  description: string;
  parametersCount: number;
  homeCollectionAvailable: boolean;
  homeCollectionCharge: number;
  popular: boolean;
}

export interface DiagnosticBooking {
  id: string;
  bookingNumber: string; // RP-DX-2026-442
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientAddress: string;
  testIds: string[];
  testNames: string[];
  centreName: string;
  date: string;
  timeSlot: string;
  collectionType: 'Centre Visit' | 'Home Sample Collection';
  totalPrice: number;
  paymentStatus: 'Paid' | 'Unpaid';
  bookingStatus: 'Booked' | 'Sample Collected' | 'Processing' | 'Report Ready' | 'Cancelled';
  reportUrl?: string;
  createdAt: string;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  paymentId: string; // rzp_pay_...
  amount: number;
  currency: string;
  status: 'captured' | 'failed' | 'refunded';
  method: 'UPI' | 'Card' | 'NetBanking' | 'Wallet';
  description: string;
  referenceType: 'Appointment' | 'Diagnostic' | 'MedicineOrder';
  referenceId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  refundId?: string;
  refundAmount?: number;
  refundReason?: string;
  createdAt: string;
  receiptUrl?: string;
}

export interface MedicineEnquiry {
  id: string;
  enquiryNumber: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  medicineName?: string;
  prescriptionUrl?: string;
  notes: string;
  preferredPharmacyId?: string;
  preferredPharmacyName?: string;
  status: 'New' | 'Under Review' | 'Fulfilled' | 'Rejected';
  aiSummary?: {
    category: string;
    urgency: 'Low' | 'Medium' | 'High';
    extractedItems: string[];
    suggestedResponse: string;
  };
  adminResponse?: string;
  createdAt: string;
}

export interface LoginHistoryRecord {
  id: string;
  userId: string;
  userEmail: string;
  userRole: UserRole;
  loginTimestamp: string;
  logoutTimestamp?: string;
  deviceType: 'Desktop' | 'Mobile' | 'Tablet';
  browser: string;
  os: string;
  sessionId: string;
  loginStatus: 'Success' | 'Failed';
  ipAddress: string;
  location: string;
  isActive: boolean;
}

export interface N8nWorkflowDefinition {
  id: string;
  workflowNumber: number;
  name: string;
  description: string;
  triggerEvent: string;
  actionList: string[];
  status: 'Active' | 'Draft' | 'Paused';
  lastTriggered?: string;
  totalExecutions: number;
  workflowJson: Record<string, unknown>;
}

export interface ApiIntegrationItem {
  id: string;
  provider: string;
  category: 'AI' | 'Payment' | 'Maps' | 'Storage' | 'Automation' | 'Messaging';
  description: string;
  isConnected: boolean;
  status: 'Operational' | 'Degraded' | 'Config Required';
  keyMasked: string;
  docsUrl: string;
  lastTested?: string;
  latencyMs?: number;
}

export interface DeliveryBagItem {
  product: MedicineProduct;
  quantity: number;
}

export interface FreeDeliveryOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryArea: string;
  notes?: string;
  hasPrescription: boolean;
  items: {
    productId: string;
    name: string;
    packaging: string;
    quantity: number;
    mrp: number;
    price: number;
  }[];
  mrpTotal: number;
  payableTotal: number;
  totalSavings: number;
  deliveryCharge: number; // Always 0 (FREE)
  status: 'Confirmed' | 'Preparing' | 'Out for Free Delivery';
  createdAt: string;
}

export interface ConsultantRequest {
  id: string;
  referenceNumber: string;
  customerName: string;
  customerPhone: string;
  area: string;
  topic: string;
  preferredTime: string;
  notes: string;
  status: 'Scheduled' | 'Callback Queued';
  createdAt: string;
}

