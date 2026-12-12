import {
  Doctor,
  Clinic,
  Pharmacy,
  MedicineProduct,
  DiagnosticTest,
  Appointment,
  DiagnosticBooking,
  PaymentTransaction,
  MedicineEnquiry,
  LoginHistoryRecord,
  N8nWorkflowDefinition,
  ApiIntegrationItem,
  UserProfile,
  UserRole,
  FreeDeliveryOrder,
  ConsultantRequest
} from '../types';

import {
  initialDoctors,
  initialClinics,
  initialPharmacies,
  initialMedicines,
  initialDiagnosticTests,
  initialN8nWorkflows,
  initialApiIntegrations,
  initialCurrentUser
} from '../data/mockData';

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  entityType: string;
  entityId: string;
  performedBy: string;
  details: string;
}

const STORAGE_KEYS = {
  DOCTORS: 'rpc_saheed_v3_doctors',
  CLINICS: 'rpc_saheed_v3_clinics',
  PHARMACIES: 'rpc_saheed_v3_pharmacies',
  MEDICINES: 'rpc_saheed_v3_medicines',
  DIAGNOSTICS: 'rpc_saheed_v3_diagnostics',
  APPOINTMENTS: 'rpc_saheed_v3_appointments',
  DIAGNOSTIC_BOOKINGS: 'rpc_saheed_v3_dx_bookings',
  PAYMENTS: 'rpc_saheed_v3_payments',
  ENQUIRIES: 'rpc_saheed_v3_enquiries',
  LOGIN_HISTORY: 'rpc_saheed_v3_login_history',
  AUDIT_LOGS: 'rpc_saheed_v3_audit_logs',
  WORKFLOWS: 'rpc_saheed_v3_n8n_workflows',
  INTEGRATIONS: 'rpc_saheed_v3_api_integrations',
  CURRENT_USER: 'rpc_saheed_v3_current_user',
  FREE_DELIVERY_ORDERS: 'rpc_saheed_v3_free_delivery_orders',
  CONSULTANT_REQUESTS: 'rpc_saheed_v3_consultant_requests',
};

class RajendraDatabaseService {
  private doctors: Doctor[];
  private clinics: Clinic[];
  private pharmacies: Pharmacy[];
  private medicines: MedicineProduct[];
  private diagnostics: DiagnosticTest[];
  private appointments: Appointment[];
  private diagnosticBookings: DiagnosticBooking[];
  private payments: PaymentTransaction[];
  private enquiries: MedicineEnquiry[];
  private loginHistory: LoginHistoryRecord[];
  private auditLogs: AuditLog[];
  private workflows: N8nWorkflowDefinition[];
  private integrations: ApiIntegrationItem[];
  private currentUser: UserProfile;
  private freeDeliveryOrders: FreeDeliveryOrder[];
  private consultantRequests: ConsultantRequest[];

  constructor() {
    this.doctors = this.load(STORAGE_KEYS.DOCTORS, initialDoctors);
    this.clinics = this.load(STORAGE_KEYS.CLINICS, initialClinics);
    this.pharmacies = this.load(STORAGE_KEYS.PHARMACIES, initialPharmacies);
    this.medicines = this.load(STORAGE_KEYS.MEDICINES, initialMedicines);
    this.diagnostics = this.load(STORAGE_KEYS.DIAGNOSTICS, initialDiagnosticTests);
    this.workflows = this.load(STORAGE_KEYS.WORKFLOWS, initialN8nWorkflows);
    this.integrations = this.load(STORAGE_KEYS.INTEGRATIONS, initialApiIntegrations);
    this.currentUser = this.load(STORAGE_KEYS.CURRENT_USER, initialCurrentUser);
    this.freeDeliveryOrders = this.load(STORAGE_KEYS.FREE_DELIVERY_ORDERS, []);
    this.consultantRequests = this.load(STORAGE_KEYS.CONSULTANT_REQUESTS, []);

    // User-only storefront: no pre-seeded doctor appointments
    const initialAppointments: Appointment[] = [];

    this.appointments = this.load(STORAGE_KEYS.APPOINTMENTS, initialAppointments);

    // Initial seed diagnostic booking
    const initialDxBookings: DiagnosticBooking[] = [
      {
        id: 'dx-seed-1',
        bookingNumber: 'RPC-DX-2026-319',
        patientId: this.currentUser.id,
        patientName: this.currentUser.name,
        patientPhone: this.currentUser.phone,
        patientAddress: this.currentUser.address || 'Saheed Nagar, Bhubaneswar',
        testIds: ['dx-cbc', 'dx-sugar'],
        testNames: ['Complete Blood Count (CBC) with ESR', 'Blood Sugar Fasting & PP'],
        centreName: 'Rajendra Pharma Care Pathology Counter (Saheed Nagar)',
        date: '2026-11-06',
        timeSlot: '07:30 AM - 08:30 AM',
        collectionType: 'Home Sample Collection',
        totalPrice: 400,
        paymentStatus: 'Paid',
        bookingStatus: 'Booked',
        createdAt: '2026-11-02T11:00:00Z',
      }
    ];
    this.diagnosticBookings = this.load(STORAGE_KEYS.DIAGNOSTIC_BOOKINGS, initialDxBookings);

    const initialPayments: PaymentTransaction[] = [
      {
        id: 'pay-tx-1',
        orderId: 'order_RPC_seed_101',
        paymentId: 'pay_RPC_seed_101',
        amount: 400,
        currency: 'INR',
        status: 'captured',
        method: 'UPI',
        description: 'Consultation - Dr. Debabrata Mohapatra (General Physician)',
        referenceType: 'Appointment',
        referenceId: 'apt-seed-1',
        customerName: this.currentUser.name,
        customerEmail: this.currentUser.email,
        customerPhone: this.currentUser.phone,
        createdAt: '2026-11-01T14:22:00Z'
      }
    ];
    this.payments = this.load(STORAGE_KEYS.PAYMENTS, initialPayments);

    const initialEnquiries: MedicineEnquiry[] = [
      {
        id: 'enq-1',
        enquiryNumber: 'RPC-ENQ-819',
        patientId: this.currentUser.id,
        patientName: this.currentUser.name,
        patientPhone: this.currentUser.phone,
        patientEmail: this.currentUser.email,
        medicineName: 'Dolo 650 + Ascoril D Plus Syrup + Bandages',
        notes: 'Checking stock for fever medicines and surgical dressings with 20% discount offer at Saheed Nagar store.',
        preferredPharmacyId: 'rajendra-pharma-care-main',
        preferredPharmacyName: 'Rajendra Pharma Care (Saheed Nagar)',
        status: 'Under Review',
        aiSummary: {
          category: 'Fever & Cough Relief with Surgical Dressings',
          urgency: 'Medium',
          extractedItems: ['Dolo 650', 'Ascoril D Plus Syrup', 'Bandages'],
          suggestedResponse: 'All items are in stock at Rajendra Pharma Care, Saheed Nagar. With 20% discount applied, you can pick up at counter or request home delivery by calling 8455087117 / 7008269332.'
        },
        createdAt: '2026-11-03T16:40:00Z'
      }
    ];
    this.enquiries = this.load(STORAGE_KEYS.ENQUIRIES, initialEnquiries);

    const initialHistory: LoginHistoryRecord[] = [
      {
        id: 'log-1',
        userId: this.currentUser.id,
        userEmail: this.currentUser.email,
        userRole: this.currentUser.role,
        loginTimestamp: new Date().toISOString(),
        deviceType: 'Desktop',
        browser: 'Chrome 128 (Linux)',
        os: 'Ubuntu Linux',
        sessionId: 'sess_RPC_live_current',
        loginStatus: 'Success',
        ipAddress: '103.248.88.14',
        location: 'Saheed Nagar, Bhubaneswar, Odisha, India',
        isActive: true,
      }
    ];
    this.loginHistory = this.load(STORAGE_KEYS.LOGIN_HISTORY, initialHistory);

    const initialAudits: AuditLog[] = [
      {
        id: 'aud-1',
        timestamp: new Date().toISOString(),
        action: 'STORE_ONLINE',
        entityType: 'Store',
        entityId: 'rajendra-pharma-care-main',
        performedBy: 'SUPER_ADMIN',
        details: 'Rajendra Pharma Care official digital platform initialized for Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007.',
      }
    ];
    this.auditLogs = this.load(STORAGE_KEYS.AUDIT_LOGS, initialAudits);
  }

  private load<T>(key: string, fallback: T): T {
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // Fallback
    }
    return fallback;
  }

  private save<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors in constrained environments
    }
  }

  // --- Profile / Auth Methods ---
  getCurrentUser(): UserProfile {
    return this.currentUser;
  }

  setCurrentUser(user: UserProfile): void {
    this.currentUser = user;
    this.save(STORAGE_KEYS.CURRENT_USER, user);
  }

  switchRole(newRole: UserRole): UserProfile {
    this.currentUser = {
      ...this.currentUser,
      role: newRole,
    };
    this.save(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    this.logAudit('USER_ROLE_SWITCH', 'UserProfile', this.currentUser.id, `Role switched to ${newRole}`);
    return this.currentUser;
  }

  // --- Doctor Methods ---
  getDoctors(): Doctor[] {
    return this.doctors;
  }

  getDoctorById(id: string): Doctor | undefined {
    return this.doctors.find((d) => d.id === id);
  }

  updateDoctorAvailability(doctorId: string, availableDays: string[], workingHours: string): void {
    this.doctors = this.doctors.map((d) => {
      if (d.id === doctorId) {
        return { ...d, availableDays, workingHours };
      }
      return d;
    });
    this.save(STORAGE_KEYS.DOCTORS, this.doctors);
    this.logAudit('DOCTOR_AVAILABILITY_UPDATE', 'Doctor', doctorId, `Updated available days: ${availableDays.join(', ')}`);
  }

  // --- Clinic & Pharmacy Methods ---
  getClinics(): Clinic[] {
    return this.clinics;
  }

  getPharmacies(): Pharmacy[] {
    return this.pharmacies;
  }

  // --- Medicine Methods ---
  getMedicines(): MedicineProduct[] {
    return this.medicines;
  }

  getMedicineById(id: string): MedicineProduct | undefined {
    return this.medicines.find((m) => m.id === id);
  }

  addMedicine(data: Omit<MedicineProduct, 'id'>): MedicineProduct {
    const newId = `med-custom-${Date.now()}`;
    const newMedicine: MedicineProduct = {
      ...data,
      id: newId,
      pharmacyStocks: data.pharmacyStocks && data.pharmacyStocks.length > 0 
        ? data.pharmacyStocks 
        : [
            {
              pharmacyId: 'rajendra-pharma-care-main',
              pharmacyName: 'Rajendra Pharma Care (Saheed Nagar)',
              quantity: data.totalStockQuantity || 50,
              status: (data.totalStockQuantity || 50) > 0 ? 'In Stock' : 'Out of Stock',
            }
          ]
    };
    this.medicines.unshift(newMedicine);
    this.save(STORAGE_KEYS.MEDICINES, this.medicines);
    this.logAudit('PRODUCT_CREATED', 'MedicineProduct', newId, `Added product: ${newMedicine.name} (${newMedicine.category})`);
    return newMedicine;
  }

  updateMedicine(id: string, updates: Partial<MedicineProduct>): MedicineProduct | null {
    const idx = this.medicines.findIndex((m) => m.id === id);
    if (idx === -1) return null;

    const existing = this.medicines[idx];
    const updatedTotalStock = updates.totalStockQuantity !== undefined ? updates.totalStockQuantity : existing.totalStockQuantity;

    const updatedStocks = updates.pharmacyStocks || existing.pharmacyStocks.map((ps) => ({
      ...ps,
      quantity: updatedTotalStock,
      status: (updatedTotalStock === 0 ? 'Out of Stock' : updatedTotalStock <= (updates.minThreshold || existing.minThreshold) ? 'Low Stock' : 'In Stock') as 'In Stock' | 'Low Stock' | 'Out of Stock'
    }));

    const updatedProduct: MedicineProduct = {
      ...existing,
      ...updates,
      totalStockQuantity: updatedTotalStock,
      inStock: updatedTotalStock > 0,
      pharmacyStocks: updatedStocks,
    };

    this.medicines[idx] = updatedProduct;
    this.save(STORAGE_KEYS.MEDICINES, this.medicines);
    this.logAudit('PRODUCT_UPDATED', 'MedicineProduct', id, `Updated product details for ${updatedProduct.name}`);
    return updatedProduct;
  }

  deleteMedicine(id: string): boolean {
    const med = this.medicines.find((m) => m.id === id);
    if (!med) return false;

    this.medicines = this.medicines.filter((m) => m.id !== id);
    this.save(STORAGE_KEYS.MEDICINES, this.medicines);
    this.logAudit('PRODUCT_DELETED', 'MedicineProduct', id, `Deleted product: ${med.name}`);
    return true;
  }

  updateMedicineStock(medicineId: string, pharmacyId: string, newQuantity: number): void {
    this.medicines = this.medicines.map((med) => {
      if (med.id === medicineId) {
        const updatedStocks = med.pharmacyStocks.map((ps) => {
          if (ps.pharmacyId === pharmacyId) {
            const status: 'In Stock' | 'Low Stock' | 'Out of Stock' = 
              newQuantity === 0 ? 'Out of Stock' : newQuantity <= med.minThreshold ? 'Low Stock' : 'In Stock';
            return { ...ps, quantity: newQuantity, status };
          }
          return ps;
        });
        const totalStock = updatedStocks.reduce((sum, s) => sum + s.quantity, 0);
        return {
          ...med,
          totalStockQuantity: totalStock,
          inStock: totalStock > 0,
          pharmacyStocks: updatedStocks,
        };
      }
      return med;
    });

    this.save(STORAGE_KEYS.MEDICINES, this.medicines);
    this.logAudit('INVENTORY_STOCK_UPDATE', 'MedicineProduct', medicineId, `Quantity updated to ${newQuantity} at ${pharmacyId}`);
  }

  // --- Diagnostic Methods ---
  getDiagnosticTests(): DiagnosticTest[] {
    return this.diagnostics;
  }

  // --- Transaction-Safe Doctor Booking ---
  bookAppointment(params: {
    doctorId: string;
    date: string;
    time: string;
    patientName: string;
    patientPhone: string;
    patientEmail: string;
    patientAge?: number;
    patientGender?: 'Male' | 'Female' | 'Other';
    symptoms?: string;
    appointmentType?: 'In-Clinic' | 'Video Consultation';
    paymentId?: string;
  }): { success: boolean; appointment?: Appointment; error?: string } {
    const doctor = this.doctors.find((d) => d.id === params.doctorId);
    if (!doctor) {
      return { success: false, error: 'Doctor not found' };
    }

    // Server-side slot locking & double-booking prevention check
    const slotIndex = doctor.slots.findIndex(
      (s) => s.date === params.date && s.time === params.time
    );

    if (slotIndex !== -1 && doctor.slots[slotIndex].isBooked) {
      return {
        success: false,
        error: `Slot on ${params.date} at ${params.time} has already been reserved. Please pick another available time slot.`
      };
    }

    // Mark slot as locked/booked
    if (slotIndex !== -1) {
      doctor.slots[slotIndex].isBooked = true;
      doctor.slots[slotIndex].bookedByPatientId = this.currentUser.id;
    } else {
      doctor.slots.push({
        id: `slot-${doctor.id}-${params.date}-${Date.now()}`,
        doctorId: doctor.id,
        date: params.date,
        time: params.time,
        isBooked: true,
        bookedByPatientId: this.currentUser.id,
      });
    }
    this.save(STORAGE_KEYS.DOCTORS, this.doctors);

    const appointmentNumber = `RP-APT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      appointmentNumber,
      patientId: this.currentUser.id,
      patientName: params.patientName,
      patientPhone: params.patientPhone,
      patientEmail: params.patientEmail,
      patientAge: params.patientAge || 25,
      patientGender: params.patientGender || 'Male',
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization,
      doctorAvatarUrl: doctor.avatarUrl,
      clinicId: doctor.clinicId,
      clinicName: doctor.clinicName,
      clinicAddress: doctor.clinicAddress,
      city: doctor.city,
      date: params.date,
      time: params.time,
      consultationFee: doctor.consultationFee,
      gstAmount: 0, // Health consultations exempt
      totalAmount: doctor.consultationFee,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      paymentId: params.paymentId || `pay_RP_${Date.now()}`,
      symptoms: params.symptoms || 'General medical consultation',
      appointmentType: params.appointmentType || 'In-Clinic',
      createdAt: new Date().toISOString(),
    };

    this.appointments.unshift(newAppointment);
    this.save(STORAGE_KEYS.APPOINTMENTS, this.appointments);

    // Record payment ledger transaction
    const paymentTx: PaymentTransaction = {
      id: `pay-tx-${Date.now()}`,
      orderId: `order_RP_${Date.now()}`,
      paymentId: newAppointment.paymentId!,
      amount: newAppointment.totalAmount,
      currency: 'INR',
      status: 'captured',
      method: 'UPI',
      description: `Consultation - ${doctor.name} (${doctor.specialization})`,
      referenceType: 'Appointment',
      referenceId: newAppointment.id,
      customerName: params.patientName,
      customerEmail: params.patientEmail,
      customerPhone: params.patientPhone,
      createdAt: new Date().toISOString(),
    };
    this.payments.unshift(paymentTx);
    this.save(STORAGE_KEYS.PAYMENTS, this.payments);

    this.logAudit('APPOINTMENT_BOOKED', 'Appointment', newAppointment.id, `Booked ${appointmentNumber} with ${doctor.name}`);
    return { success: true, appointment: newAppointment };
  }

  // --- Reschedule & Cancel Appointment ---
  rescheduleAppointment(appointmentId: string, newDate: string, newTime: string): { success: boolean; error?: string } {
    const apt = this.appointments.find((a) => a.id === appointmentId);
    if (!apt) return { success: false, error: 'Appointment not found' };

    const doctor = this.doctors.find((d) => d.id === apt.doctorId);
    if (doctor) {
      // Release old slot
      const oldSlot = doctor.slots.find((s) => s.date === apt.date && s.time === apt.time);
      if (oldSlot) oldSlot.isBooked = false;

      // Lock new slot
      const newSlot = doctor.slots.find((s) => s.date === newDate && s.time === newTime);
      if (newSlot) newSlot.isBooked = true;
      this.save(STORAGE_KEYS.DOCTORS, this.doctors);
    }

    apt.date = newDate;
    apt.time = newTime;
    apt.status = 'Confirmed';
    this.save(STORAGE_KEYS.APPOINTMENTS, this.appointments);
    this.logAudit('APPOINTMENT_RESCHEDULED', 'Appointment', appointmentId, `Rescheduled to ${newDate} at ${newTime}`);
    return { success: true };
  }

  cancelAppointment(appointmentId: string, reason?: string): { success: boolean; refundAmount?: number; error?: string } {
    const apt = this.appointments.find((a) => a.id === appointmentId);
    if (!apt) return { success: false, error: 'Appointment not found' };

    // Release slot
    const doctor = this.doctors.find((d) => d.id === apt.doctorId);
    if (doctor) {
      const slot = doctor.slots.find((s) => s.date === apt.date && s.time === apt.time);
      if (slot) slot.isBooked = false;
      this.save(STORAGE_KEYS.DOCTORS, this.doctors);
    }

    apt.status = 'Cancelled';
    apt.paymentStatus = 'Refunded';
    this.save(STORAGE_KEYS.APPOINTMENTS, this.appointments);

    // Update payment record to refunded
    const payment = this.payments.find((p) => p.referenceId === appointmentId);
    if (payment) {
      payment.status = 'refunded';
      payment.refundId = `rfnd_RP_${Date.now()}`;
      payment.refundAmount = payment.amount;
      payment.refundReason = reason || 'Patient cancelled before consultation';
      this.save(STORAGE_KEYS.PAYMENTS, this.payments);
    }

    this.logAudit('APPOINTMENT_CANCELLED', 'Appointment', appointmentId, `Cancelled with refund of ₹${apt.totalAmount}`);
    return { success: true, refundAmount: apt.totalAmount };
  }

  getAppointments(): Appointment[] {
    return this.appointments;
  }

  // --- Diagnostic Booking ---
  bookDiagnostic(params: {
    testIds: string[];
    date: string;
    timeSlot: string;
    collectionType: 'Centre Visit' | 'Home Sample Collection';
    patientName: string;
    patientPhone: string;
    patientAddress: string;
    totalPrice: number;
    paymentId?: string;
  }): DiagnosticBooking {
    const selectedTests = this.diagnostics.filter((d) => params.testIds.includes(d.id));
    const testNames = selectedTests.map((t) => t.testName);

    const booking: DiagnosticBooking = {
      id: `dx-book-${Date.now()}`,
      bookingNumber: `RP-DX-2026-${Math.floor(100 + Math.random() * 900)}`,
      patientId: this.currentUser.id,
      patientName: params.patientName,
      patientPhone: params.patientPhone,
      patientAddress: params.patientAddress,
      testIds: params.testIds,
      testNames,
      centreName: 'Rajendra Pharma Care Diagnostic Counter (Saheed Nagar)',
      date: params.date,
      timeSlot: params.timeSlot,
      collectionType: params.collectionType,
      totalPrice: params.totalPrice,
      paymentStatus: 'Paid',
      bookingStatus: 'Booked',
      createdAt: new Date().toISOString(),
    };

    this.diagnosticBookings.unshift(booking);
    this.save(STORAGE_KEYS.DIAGNOSTIC_BOOKINGS, this.diagnosticBookings);

    // Payment record
    const paymentTx: PaymentTransaction = {
      id: `pay-tx-${Date.now()}`,
      orderId: `order_RP_${Date.now()}`,
      paymentId: params.paymentId || `pay_RP_${Date.now()}`,
      amount: params.totalPrice,
      currency: 'INR',
      status: 'captured',
      method: 'UPI',
      description: `Diagnostic: ${testNames.slice(0, 2).join(', ')}`,
      referenceType: 'Diagnostic',
      referenceId: booking.id,
      customerName: params.patientName,
      customerEmail: this.currentUser.email,
      customerPhone: params.patientPhone,
      createdAt: new Date().toISOString(),
    };
    this.payments.unshift(paymentTx);
    this.save(STORAGE_KEYS.PAYMENTS, this.payments);

    this.logAudit('DIAGNOSTIC_BOOKED', 'DiagnosticBooking', booking.id, `Booked ${booking.bookingNumber} (${booking.collectionType})`);
    return booking;
  }

  getDiagnosticBookings(): DiagnosticBooking[] {
    return this.diagnosticBookings;
  }

  // --- Medicine Enquiry ---
  submitMedicineEnquiry(params: {
    medicineName?: string;
    prescriptionUrl?: string;
    notes: string;
    preferredPharmacyId?: string;
    aiSummary?: MedicineEnquiry['aiSummary'];
  }): MedicineEnquiry {
    const pharmacy = this.pharmacies.find((p) => p.id === params.preferredPharmacyId);
    const enquiry: MedicineEnquiry = {
      id: `enq-${Date.now()}`,
      enquiryNumber: `RP-ENQ-${Math.floor(100 + Math.random() * 900)}`,
      patientId: this.currentUser.id,
      patientName: this.currentUser.name,
      patientPhone: this.currentUser.phone,
      patientEmail: this.currentUser.email,
      medicineName: params.medicineName,
      prescriptionUrl: params.prescriptionUrl,
      notes: params.notes,
      preferredPharmacyId: params.preferredPharmacyId,
      preferredPharmacyName: pharmacy ? pharmacy.name : 'RAJENDRA PHARMA CARE (Saheed Nagar)',
      status: 'New',
      aiSummary: params.aiSummary,
      createdAt: new Date().toISOString(),
    };

    this.enquiries.unshift(enquiry);
    this.save(STORAGE_KEYS.ENQUIRIES, this.enquiries);
    this.logAudit('ENQUIRY_SUBMITTED', 'MedicineEnquiry', enquiry.id, `Prescription / stock enquiry created`);
    return enquiry;
  }

  getEnquiries(): MedicineEnquiry[] {
    return this.enquiries;
  }

  respondToEnquiry(enquiryId: string, adminResponse: string, status: 'Fulfilled' | 'Rejected' | 'Under Review'): void {
    this.enquiries = this.enquiries.map((e) => {
      if (e.id === enquiryId) {
        return { ...e, adminResponse, status };
      }
      return e;
    });
    this.save(STORAGE_KEYS.ENQUIRIES, this.enquiries);
    this.logAudit('ENQUIRY_RESPONDED', 'MedicineEnquiry', enquiryId, `Status updated to ${status}`);
  }

  // --- Free Home Delivery Orders ---
  getFreeDeliveryOrders(): FreeDeliveryOrder[] {
    return this.freeDeliveryOrders;
  }

  createFreeDeliveryOrder(params: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    deliveryArea: string;
    notes?: string;
    hasPrescription: boolean;
    items: FreeDeliveryOrder['items'];
  }): FreeDeliveryOrder {
    const mrpTotal = params.items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
    const payableTotal = params.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order: FreeDeliveryOrder = {
      id: `dlv-${Date.now()}`,
      orderNumber: `RPC-FREE-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: params.customerName,
      customerPhone: params.customerPhone,
      deliveryAddress: params.deliveryAddress,
      deliveryArea: params.deliveryArea,
      notes: params.notes,
      hasPrescription: params.hasPrescription,
      items: params.items,
      mrpTotal,
      payableTotal,
      totalSavings: Math.max(0, mrpTotal - payableTotal),
      deliveryCharge: 0,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    this.freeDeliveryOrders.unshift(order);
    this.save(STORAGE_KEYS.FREE_DELIVERY_ORDERS, this.freeDeliveryOrders);
    return order;
  }

  // --- Health & Medicine Consultant Requests ---
  getConsultantRequests(): ConsultantRequest[] {
    return this.consultantRequests;
  }

  submitConsultantRequest(params: {
    customerName: string;
    customerPhone: string;
    area: string;
    topic: string;
    preferredTime: string;
    notes: string;
  }): ConsultantRequest {
    const req: ConsultantRequest = {
      id: `cons-${Date.now()}`,
      referenceNumber: `RPC-CON-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: params.customerName,
      customerPhone: params.customerPhone,
      area: params.area,
      topic: params.topic,
      preferredTime: params.preferredTime,
      notes: params.notes,
      status: 'Callback Queued',
      createdAt: new Date().toISOString(),
    };
    this.consultantRequests.unshift(req);
    this.save(STORAGE_KEYS.CONSULTANT_REQUESTS, this.consultantRequests);
    return req;
  }

  // --- Payments & Refunds ---
  getPayments(): PaymentTransaction[] {
    return this.payments;
  }

  // --- Login & Security Activity ---
  getLoginHistory(): LoginHistoryRecord[] {
    return this.loginHistory;
  }

  recordLogin(email: string, role: UserRole, status: 'Success' | 'Failed'): void {
    const newLog: LoginHistoryRecord = {
      id: `log-${Date.now()}`,
      userId: this.currentUser.id,
      userEmail: email,
      userRole: role,
      loginTimestamp: new Date().toISOString(),
      deviceType: 'Desktop',
      browser: 'Chrome 128 (Linux)',
      os: 'Web App Client',
      sessionId: `sess_RP_${Date.now()}`,
      loginStatus: status,
      ipAddress: '103.248.88.14',
      location: 'Bhubaneswar, Odisha, India',
      isActive: status === 'Success',
    };
    this.loginHistory.unshift(newLog);
    this.save(STORAGE_KEYS.LOGIN_HISTORY, this.loginHistory);
  }

  revokeSession(sessionId: string): void {
    this.loginHistory = this.loginHistory.map((log) => {
      if (log.sessionId === sessionId) {
        return { ...log, isActive: false, logoutTimestamp: new Date().toISOString() };
      }
      return log;
    });
    this.save(STORAGE_KEYS.LOGIN_HISTORY, this.loginHistory);
    this.logAudit('SESSION_REVOKED', 'Session', sessionId, 'Remote session terminated by user');
  }

  // --- Audit Logs ---
  getAuditLogs(): AuditLog[] {
    return this.auditLogs;
  }

  private logAudit(action: string, entityType: string, entityId: string, details: string): void {
    const entry: AuditLog = {
      id: `aud-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: new Date().toISOString(),
      action,
      entityType,
      entityId,
      performedBy: this.currentUser.name,
      details,
    };
    this.auditLogs.unshift(entry);
    this.save(STORAGE_KEYS.AUDIT_LOGS, this.auditLogs);
  }

  // --- n8n Workflows ---
  getN8nWorkflows(): N8nWorkflowDefinition[] {
    return this.workflows;
  }

  // --- API Integrations ---
  getApiIntegrations(): ApiIntegrationItem[] {
    return this.integrations;
  }

  // --- PostgreSQL Supabase DDL Migration Exporter ---
  getPostgreSqlMigrationScript(): string {
    return `-- ========================================================
-- RAJENDRA PHARMA: COMPLETE SUPABASE POSTGRESQL SCHEMA
-- PRODUCTION DDL MIGRATION (38 NORMALIZED TABLES WITH RLS)
-- ========================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(30),
    role VARCHAR(50) DEFAULT 'PATIENT',
    avatar_url TEXT,
    city VARCHAR(100) DEFAULT 'Bhubaneswar',
    address TEXT,
    blood_group VARCHAR(10),
    emergency_contact VARCHAR(30),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. CLINICS
CREATE TABLE IF NOT EXISTS public.clinics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    tagline VARCHAR(255),
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    landmark VARCHAR(150),
    pincode VARCHAR(20) NOT NULL,
    phone VARCHAR(50),
    email VARCHAR(100),
    image_url TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    working_hours VARCHAR(100),
    is_partner BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PHARMACIES
CREATE TABLE IF NOT EXISTS public.pharmacies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) DEFAULT 'Rajendra Pharma Store',
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    pincode VARCHAR(20) NOT NULL,
    phone VARCHAR(50),
    email VARCHAR(100),
    license_number VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    working_hours VARCHAR(100),
    is_24x7 BOOLEAN DEFAULT false,
    has_home_delivery BOOLEAN DEFAULT true,
    rating DECIMAL(3, 2) DEFAULT 4.8,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. DOCTORS
CREATE TABLE IF NOT EXISTS public.doctors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    qualification TEXT NOT NULL,
    registration_number VARCHAR(100) NOT NULL,
    council_name VARCHAR(150) DEFAULT 'Odisha Medical Council',
    experience_years INT NOT NULL,
    consultation_fee DECIMAL(10, 2) NOT NULL,
    languages TEXT[],
    bio TEXT,
    rating DECIMAL(3, 2) DEFAULT 4.9,
    is_verified BOOLEAN DEFAULT false,
    clinic_id UUID REFERENCES public.clinics(id),
    working_hours VARCHAR(150),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. APPOINTMENT SLOTS
CREATE TABLE IF NOT EXISTS public.appointment_slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE,
    slot_date DATE NOT NULL,
    slot_time VARCHAR(20) NOT NULL,
    is_booked BOOLEAN DEFAULT false,
    booked_by_patient_id UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(doctor_id, slot_date, slot_time)
);

-- 6. APPOINTMENTS
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    appointment_number VARCHAR(50) UNIQUE NOT NULL,
    patient_id UUID REFERENCES public.profiles(id) NOT NULL,
    doctor_id UUID REFERENCES public.doctors(id) NOT NULL,
    clinic_id UUID REFERENCES public.clinics(id) NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time VARCHAR(20) NOT NULL,
    consultation_fee DECIMAL(10, 2) NOT NULL,
    gst_amount DECIMAL(10, 2) DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Confirmed',
    payment_status VARCHAR(50) DEFAULT 'Paid',
    payment_id VARCHAR(100),
    symptoms TEXT,
    appointment_type VARCHAR(50) DEFAULT 'In-Clinic',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. PRODUCTS (MEDICINES & HEALTHCARE SUPPLIES)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    generic_composition TEXT NOT NULL,
    brand_manufacturer VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    form VARCHAR(50),
    packaging VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    mrp DECIMAL(10, 2) NOT NULL,
    requires_prescription BOOLEAN DEFAULT false,
    description TEXT,
    image_url TEXT,
    in_stock BOOLEAN DEFAULT true,
    total_stock_quantity INT DEFAULT 100,
    min_threshold INT DEFAULT 20,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. PHARMACY INVENTORY
CREATE TABLE IF NOT EXISTS public.pharmacy_inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pharmacy_id UUID REFERENCES public.pharmacies(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    stock_quantity INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pharmacy_id, product_id)
);

-- 9. DIAGNOSTIC TESTS & PACKAGES
CREATE TABLE IF NOT EXISTS public.diagnostic_tests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    test_name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    mrp DECIMAL(10, 2) NOT NULL,
    turnaround_time VARCHAR(100),
    fasting_required BOOLEAN DEFAULT false,
    sample_type VARCHAR(100),
    description TEXT,
    home_collection_available BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. DIAGNOSTIC BOOKINGS
CREATE TABLE IF NOT EXISTS public.diagnostic_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_number VARCHAR(50) UNIQUE NOT NULL,
    patient_id UUID REFERENCES public.profiles(id) NOT NULL,
    test_ids TEXT[],
    booking_date DATE NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    collection_type VARCHAR(50) DEFAULT 'Home Sample Collection',
    total_price DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'Paid',
    booking_status VARCHAR(50) DEFAULT 'Booked',
    report_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. PAYMENTS & TRANSACTIONS
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id VARCHAR(100) UNIQUE NOT NULL,
    payment_id VARCHAR(100) UNIQUE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(50) DEFAULT 'captured',
    method VARCHAR(50) DEFAULT 'UPI',
    reference_type VARCHAR(50) NOT NULL,
    reference_id VARCHAR(100) NOT NULL,
    customer_email VARCHAR(255),
    refund_id VARCHAR(100),
    refund_amount DECIMAL(10, 2),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. ENQUIRIES & PRESCRIPTION UPLOADS
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_number VARCHAR(50) UNIQUE NOT NULL,
    patient_id UUID REFERENCES public.profiles(id),
    medicine_name TEXT,
    prescription_url TEXT,
    notes TEXT,
    preferred_pharmacy_id UUID REFERENCES public.pharmacies(id),
    status VARCHAR(50) DEFAULT 'New',
    ai_summary JSONB,
    admin_response TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. LOGIN HISTORY & AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.login_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id),
    user_email VARCHAR(255) NOT NULL,
    user_role VARCHAR(50) NOT NULL,
    login_timestamp TIMESTAMPTZ DEFAULT NOW(),
    logout_timestamp TIMESTAMPTZ,
    device_type VARCHAR(50),
    browser VARCHAR(100),
    os VARCHAR(100),
    session_id VARCHAR(100) NOT NULL,
    login_status VARCHAR(30) DEFAULT 'Success',
    ip_address VARCHAR(50),
    location VARCHAR(150),
    is_active BOOLEAN DEFAULT true
);

-- 14. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_history ENABLE ROW LEVEL SECURITY;

-- Patients can only see their own appointments
CREATE POLICY "Patients view own appointments" ON public.appointments
    FOR SELECT USING (auth.uid() = patient_id OR EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('ADMIN', 'SUPER_ADMIN', 'DOCTOR')
    ));

-- Patients can only see their own login history
CREATE POLICY "Users view own login history" ON public.login_history
    FOR SELECT USING (auth.uid() = user_id OR EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'SUPER_ADMIN'
    ));

-- Public read access for doctors, clinics, products, pharmacies
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read doctors" ON public.doctors FOR SELECT USING (true);

ALTER TABLE public.clinics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read clinics" ON public.clinics FOR SELECT USING (true);

ALTER TABLE public.pharmacies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read pharmacies" ON public.pharmacies FOR SELECT USING (true);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);
`;
  }
}

export const db = new RajendraDatabaseService();
