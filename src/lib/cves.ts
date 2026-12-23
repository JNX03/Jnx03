// Product, issue and CVSS base score as published on cve.org.
export const CVE_INFO: Record<string, { product: string; issue: string; th: string; score: number }> = {
  "CVE-2026-1291": { product: "Meow Gallery", issue: "Missing authorization on shortcode creation", th: "ไม่ตรวจสิทธิ์การสร้าง shortcode", score: 4.3 },
  "CVE-2026-3581": { product: "Basic Google Maps Placemarks", issue: "Missing authorization on map settings", th: "ไม่ตรวจสิทธิ์การแก้ค่าแผนที่", score: 5.3 },
  "CVE-2026-4032": { product: "CodeColorer", issue: "Unauthenticated stored XSS", th: "Stored XSS โดยไม่ต้องเข้าสู่ระบบ", score: 6.1 },
  "CVE-2026-4087": { product: "Pre* Party Resource Hints", issue: "Authenticated SQL injection", th: "SQL injection โดยผู้ใช้ที่เข้าสู่ระบบ", score: 6.5 },
  "CVE-2026-4607": { product: "ProfileGrid", issue: "Missing authorization on group settings", th: "ไม่ตรวจสิทธิ์การแก้ค่ากลุ่ม", score: 4.3 },
  "CVE-2026-5694": { product: "Quick Interest Slider", issue: "Unauthenticated stored XSS", th: "Stored XSS โดยไม่ต้องเข้าสู่ระบบ", score: 7.2 },
  "CVE-2026-34891": { product: "IDPay Payment Gateway for WooCommerce", issue: "Sensitive data exposure", th: "ข้อมูลสำคัญรั่วไหล", score: 7.5 },
  "CVE-2026-13378": { product: "Form Vibes", issue: "Unauthenticated stored XSS", th: "Stored XSS โดยไม่ต้องเข้าสู่ระบบ", score: 7.2 },
  "CVE-2026-13425": { product: "Database for CF7", issue: "Unauthenticated stored XSS", th: "Stored XSS โดยไม่ต้องเข้าสู่ระบบ", score: 7.2 },
  "CVE-2026-13440": { product: "StoreGrowth for WooCommerce", issue: "Unauthenticated stored XSS", th: "Stored XSS โดยไม่ต้องเข้าสู่ระบบ", score: 7.2 },
};
