import { DeliveryBagItem, MedicineProduct } from '../types';

export const STORE_WHATSAPP_PRIMARY = '917008269332';
export const STORE_WHATSAPP_SECONDARY = '918455087117';

export type StoreWhatsAppLine = typeof STORE_WHATSAPP_PRIMARY | typeof STORE_WHATSAPP_SECONDARY;

export const BHUBANESWAR_AREAS = [
  'Saheed Nagar',
  'VSS Nagar',
  'Rasulgarh',
  'Satya Nagar',
  'Acharya Vihar',
  'Nayapalli',
  'Bapuji Nagar',
  'Unit 4 / Unit 9',
  'Patia / Chandrasekharpur',
  'Other Bhubaneswar Area',
];

export interface CustomerDeliveryProfile {
  name: string;
  phone: string;
  area: string;
  deliveryLocation: string;
}

const DELIVERY_PROFILE_KEY = 'rpc_customer_delivery_profile_v1';

export function loadSavedDeliveryProfile(): CustomerDeliveryProfile {
  try {
    const raw = localStorage.getItem(DELIVERY_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        phone: typeof parsed.phone === 'string' ? parsed.phone : '',
        area: typeof parsed.area === 'string' && parsed.area ? parsed.area : 'Saheed Nagar',
        deliveryLocation:
          typeof parsed.deliveryLocation === 'string' ? parsed.deliveryLocation : '',
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    name: '',
    phone: '',
    area: 'Saheed Nagar',
    deliveryLocation: '',
  };
}

export function saveDeliveryProfile(profile: CustomerDeliveryProfile): void {
  try {
    localStorage.setItem(DELIVERY_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage write errors
  }
}

export function formatDisplayPhone(waLine: StoreWhatsAppLine): string {
  return waLine === STORE_WHATSAPP_SECONDARY ? '8455087117' : '7008269332';
}

export function buildWhatsAppLink(
  message: string,
  phone: StoreWhatsAppLine = STORE_WHATSAPP_PRIMARY
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export interface SingleProductWhatsAppParams {
  product?: MedicineProduct;
  customItemsText?: string;
  quantity?: number;
  customerName: string;
  customerPhone?: string;
  deliveryArea: string;
  deliveryLocation: string;
  notes?: string;
}

export function buildSingleProductWhatsAppMessage(params: SingleProductWhatsAppParams): string {
  const qty = params.quantity ?? 1;

  if (params.product) {
    const total = (params.product.price * qty).toFixed(2);
    const mrpTotal = (params.product.mrp * qty).toFixed(2);
    return [
      '*NEW ORDER — RAJENDRA PHARMA CARE (FREE HOME DELIVERY)*',
      `Store: Saheed Nagar, Bhubaneswar (Pin 751007)`,
      '',
      `*Product:* ${params.product.name}`,
      `Pack: ${params.product.packaging} (${params.product.category})`,
      `Quantity: ${qty}`,
      `Price: ₹${total} (MRP ₹${mrpTotal} · Up to 20% Off)`,
      `Prescription Required: ${
        params.product.requiresPrescription ? 'Yes (Will share Rx photo)' : 'No (OTC)'
      }`,
      'Home Delivery Fee: FREE (₹0)',
      '',
      '*Customer Name & Delivery Location:*',
      `Name: ${params.customerName}`,
      params.customerPhone ? `Phone: ${params.customerPhone}` : null,
      `Delivery Area: ${params.deliveryArea}, Bhubaneswar`,
      `Location of Delivery: ${params.deliveryLocation}`,
      params.notes ? `Notes: ${params.notes}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  }

  return [
    '*NEW ORDER — RAJENDRA PHARMA CARE (FREE HOME DELIVERY)*',
    `Store: Saheed Nagar, Bhubaneswar (Pin 751007)`,
    '',
    '*Medicines / Items Needed:*',
    params.customItemsText || 'Please assist with medicine order',
    'Home Delivery Fee: FREE (₹0)',
    '',
    '*Customer Name & Delivery Location:*',
    `Name: ${params.customerName}`,
    params.customerPhone ? `Phone: ${params.customerPhone}` : null,
    `Delivery Area: ${params.deliveryArea}, Bhubaneswar`,
    `Location of Delivery: ${params.deliveryLocation}`,
    params.notes ? `Notes: ${params.notes}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export interface BagOrderWhatsAppParams {
  orderNumber?: string;
  items: DeliveryBagItem[];
  mrpTotal: number;
  payableTotal: number;
  totalSavings: number;
  customerName: string;
  customerPhone: string;
  deliveryArea: string;
  deliveryAddress: string;
  hasPrescription: boolean;
  notes?: string;
}

export function buildBagOrderWhatsAppMessage(params: BagOrderWhatsAppParams): string {
  const itemLines = params.items.map(
    ({ product, quantity }, idx) =>
      `${idx + 1}. ${product.name} (${product.packaging}) x ${quantity} = ₹${(
        product.price * quantity
      ).toFixed(2)}`
  );

  return [
    `*FREE HOME DELIVERY ORDER — RAJENDRA PHARMA CARE*`,
    params.orderNumber ? `Order Ref: ${params.orderNumber}` : null,
    `Store: Saheed Nagar, Bhubaneswar (Pin 751007)`,
    '',
    '*Items Ordered:*',
    ...itemLines,
    '',
    `Total MRP: ₹${params.mrpTotal.toFixed(2)}`,
    `Store Savings (20% Off): -₹${params.totalSavings.toFixed(2)}`,
    `Home Delivery Charge: FREE (₹0)`,
    `*Payable on Delivery: ₹${params.payableTotal.toFixed(2)}*`,
    '',
    '*Customer Name & Delivery Location:*',
    `Name: ${params.customerName || '[Enter Full Name]'}`,
    params.customerPhone ? `Phone: ${params.customerPhone}` : null,
    `Delivery Area: ${params.deliveryArea}, Bhubaneswar`,
    `Location of Delivery: ${params.deliveryAddress || '[Enter Delivery Location]'}`,
    `Prescription Ready: ${params.hasPrescription ? 'Yes' : 'No / OTC items'}`,
    params.notes ? `Notes: ${params.notes}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export interface MedicineEnquiryWhatsAppParams {
  enquiryNumber?: string;
  enquiryType: string;
  urgency: string;
  medicineNames: string;
  quantityOrDuration: string;
  hasPrescription: boolean;
  deliveryMode: 'FREE Home Delivery (₹0)' | 'Store Pickup (Saheed Nagar)';
  customerName: string;
  customerPhone: string;
  area: string;
  address: string;
  notes?: string;
}

export function buildMedicineEnquiryWhatsAppMessage(params: MedicineEnquiryWhatsAppParams): string {
  return [
    `*MEDICINE ENQUIRY — RAJENDRA PHARMA CARE*`,
    params.enquiryNumber ? `Enquiry Ref: ${params.enquiryNumber}` : null,
    `Enquiry Category: ${params.enquiryType}`,
    `Urgency: ${params.urgency}`,
    `Fulfillment: ${params.deliveryMode}`,
    '',
    `*Requested Medicines / Products:*`,
    params.medicineNames || 'See attached prescription / notes',
    params.quantityOrDuration ? `Quantity / Duration: ${params.quantityOrDuration}` : null,
    `Valid Prescription Available: ${params.hasPrescription ? 'Yes (will attach photo here)' : 'No / OTC enquiry'}`,
    '',
    '*Customer Name & Delivery Location:*',
    `Name: ${params.customerName || '[Enter Full Name]'}`,
    params.customerPhone ? `Phone: ${params.customerPhone}` : null,
    `Locality: ${params.area}, Bhubaneswar`,
    `Location of Delivery: ${params.address || '[Enter Delivery Location]'}`,
    params.notes ? `Additional Notes: ${params.notes}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}
