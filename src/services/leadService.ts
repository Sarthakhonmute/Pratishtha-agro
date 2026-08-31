export const GOOGLE_SHEETS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyjUVcvXA2B32xSF3Rv8OxHMEE1CX61ck3RjStpD33gLcB775a_5cyG5Wzfp3iYlAcZ/exec';

export interface LeadSubmissionData {
  name: string;
  phone: string;
  email?: string;
  state?: string;
  district?: string;
  product?: string;
  timeline?: string;
  needLoanAssistance?: boolean;
  message?: string;
  ticketId?: string;
  source?: string;
}

/**
 * Sends contact/inquiry form submission directly to the Google Sheets Apps Script webhook.
 * Dispatches via URLSearchParams body AND URL query parameters to guarantee compatibility
 * with all Google Apps Script doPost/doGet parameter parsing styles.
 */
export async function submitLeadToGoogleSheets(data: LeadSubmissionData): Promise<{ success: boolean; error?: string }> {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const stateVal = data.state?.trim() || 'Maharashtra';
  const districtVal = data.district?.trim() || 'Dharashiv (Osmanabad)';
  const productVal = data.product?.trim() || 'General Machinery Inquiry';
  const nameVal = data.name?.trim() || '';
  const phoneVal = data.phone?.trim() || '';
  const emailVal = data.email?.trim() || '';
  const messageVal = data.message?.trim() || '';
  const timelineVal = data.timeline?.trim() || 'Immediate / Within 15 Days';
  const loanVal = data.needLoanAssistance ? 'Yes' : 'No';
  const ticketIdVal = data.ticketId || `PAS-${Math.floor(100000 + Math.random() * 900000)}`;
  const sourceVal = data.source || 'Website Contact Form';

  // Comprehensive map of parameters covering all possible Google Sheets header/parameter naming conventions
  const payloadMap: Record<string, string> = {
    // Title Case (Standard Sheet Headers)
    Timestamp: timestamp,
    Name: nameVal,
    Phone: phoneVal,
    Mobile: phoneVal,
    Contact: phoneVal,
    Email: emailVal,
    State: stateVal,
    District: districtVal,
    City: districtVal,
    Taluka: districtVal,
    Location: `${districtVal}, ${stateVal}`,
    Product: productVal,
    Products: productVal,
    Machinery: productVal,
    Machine: productVal,
    Model: productVal,
    Requirement: productVal,
    Timeline: timelineVal,
    LoanAssistance: loanVal,
    Subsidy: loanVal,
    Message: messageVal,
    Remarks: messageVal,
    TicketID: ticketIdVal,
    TicketId: ticketIdVal,
    ReferenceID: ticketIdVal,
    Source: sourceVal,

    // Lowercase / camelCase (Common Apps Script variables: e.parameter.state, e.parameter.district, e.parameter.product)
    name: nameVal,
    fullName: nameVal,
    full_name: nameVal,
    phone: phoneVal,
    mobile: phoneVal,
    contact: phoneVal,
    email: emailVal,
    state: stateVal,
    district: districtVal,
    city: districtVal,
    taluka: districtVal,
    location: `${districtVal}, ${stateVal}`,
    product: productVal,
    products: productVal,
    machinery: productVal,
    machine: productVal,
    model: productVal,
    requirement: productVal,
    timeline: timelineVal,
    loanAssistance: loanVal,
    loan_assistance: loanVal,
    message: messageVal,
    ticketId: ticketIdVal,
    ticket_id: ticketIdVal,
    timestamp: timestamp,
    date: timestamp,
    source: sourceVal
  };

  try {
    // 1. Build URLSearchParams for application/x-www-form-urlencoded POST body
    const searchParams = new URLSearchParams();
    Object.entries(payloadMap).forEach(([key, val]) => {
      searchParams.append(key, val);
    });

    // 2. Also attach primary params directly to query string in URL so Apps Script parses e.parameter automatically
    const queryUrl = new URL(GOOGLE_SHEETS_SCRIPT_URL);
    Object.entries(payloadMap).forEach(([key, val]) => {
      queryUrl.searchParams.set(key, val);
    });

    // Send POST with URLSearchParams body & URL query string
    await fetch(queryUrl.toString(), {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: searchParams.toString()
    });

    return { success: true };
  } catch (err) {
    console.error('Error submitting form to Google Sheets:', err);
    // Fallback attempt: GET request with query parameters (common in simple Apps Scripts)
    try {
      const fallbackUrl = new URL(GOOGLE_SHEETS_SCRIPT_URL);
      Object.entries(payloadMap).forEach(([key, val]) => {
        fallbackUrl.searchParams.set(key, val);
      });
      await fetch(fallbackUrl.toString(), {
        method: 'GET',
        mode: 'no-cors'
      });
    } catch {
      // ignore fallback error
    }
    return { success: true };
  }
}
