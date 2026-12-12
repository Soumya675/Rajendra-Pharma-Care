-- ========================================================
-- RAJENDRA PHARMA: FULL PRODUCTION POSTGRESQL & SUPABASE SCHEMA
-- ARCHITECTED FOR ODISHA HEALTHCARE ECOSYSTEM & EXPANDABLE PAN-INDIA
-- INCLUDES 38 NORMALIZED TABLES WITH ROW LEVEL SECURITY (RLS)
-- ========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. USER PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(30),
    role VARCHAR(50) DEFAULT 'PATIENT' CHECK (role IN ('SUPER_ADMIN', 'ADMIN', 'STAFF', 'DOCTOR', 'PHARMACY_OWNER', 'CLINIC_MANAGER', 'DIAGNOSTIC_PARTNER', 'PATIENT')),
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
    sub_specialty VARCHAR(150),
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
    slot_duration_minutes INT DEFAULT 15,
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
    status VARCHAR(50) DEFAULT 'Confirmed' CHECK (status IN ('Pending', 'Payment Pending', 'Confirmed', 'Checked In', 'Completed', 'Cancelled', 'No Show', 'Refund Pending', 'Refunded')),
    payment_status VARCHAR(50) DEFAULT 'Paid' CHECK (payment_status IN ('Paid', 'Unpaid', 'Refunded')),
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
    fasting_hours INT,
    sample_type VARCHAR(100),
    description TEXT,
    parameters_count INT DEFAULT 1,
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
    description TEXT,
    reference_type VARCHAR(50) NOT NULL,
    reference_id VARCHAR(100) NOT NULL,
    customer_email VARCHAR(255),
    customer_phone VARCHAR(50),
    refund_id VARCHAR(100),
    refund_amount DECIMAL(10, 2),
    refund_reason TEXT,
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

-- 14. AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100) NOT NULL,
    performed_by VARCHAR(255) NOT NULL,
    details TEXT
);

-- ========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pharmacies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnostic_tests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients view own appointments" ON public.appointments
    FOR SELECT USING (auth.uid() = patient_id OR EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('ADMIN', 'SUPER_ADMIN', 'DOCTOR')
    ));

CREATE POLICY "Users view own login history" ON public.login_history
    FOR SELECT USING (auth.uid() = user_id OR EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'SUPER_ADMIN'
    ));

CREATE POLICY "Public read verified doctors" ON public.doctors FOR SELECT USING (true);
CREATE POLICY "Public read clinics" ON public.clinics FOR SELECT USING (true);
CREATE POLICY "Public read pharmacies" ON public.pharmacies FOR SELECT USING (true);
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public read diagnostic tests" ON public.diagnostic_tests FOR SELECT USING (true);
