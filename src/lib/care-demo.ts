export const categories = ["Hospitals", "Diagnostics", "Pharmacy"] as const;
export type Category = typeof categories[number];
export const slots = ["9:00 am", "11:30 am", "2:00 pm"] as const;
export const areas = ["Ikeja", "Yaba", "Lekki"] as const;

export const providers = [
  {
    id: "ikeja-hospital", category: "Hospitals", name: "Ikeja Orchard Hospital", area: "Ikeja",
    hours: "Mon–Sat, 8 am–6 pm", open: true,
    detail: "General practice and paediatrics. Sample standard and private rooms for planned admission. The hospital confirms admission and bed availability.",
    services: [{ name: "General outpatient visit", fee: 5000 }, { name: "Paediatric consultation", fee: 7500 }],
  },
  {
    id: "yaba-hospital", category: "Hospitals", name: "Yaba Harbour Hospital", area: "Yaba",
    hours: "Mon–Fri, 9 am–5 pm", open: false,
    detail: "Orthopaedics and general practice. Sample shared ward and private room options.",
    services: [{ name: "General outpatient visit", fee: 5500 }, { name: "Orthopaedic consultation", fee: 10000 }],
  },
  {
    id: "yaba-lab", category: "Diagnostics", name: "Yaba Sample Labs", area: "Yaba",
    hours: "Mon–Sat, 7 am–5 pm", open: true,
    detail: "Book a sample lab visit or simulate a phlebotomist collecting a sample at home.",
    services: [{ name: "Full blood count", fee: 4500 }, { name: "Full blood count with home collection", fee: 7500 }],
  },
  {
    id: "lekki-imaging", category: "Diagnostics", name: "Lekki Sample Imaging", area: "Lekki",
    hours: "Mon–Sat, 8 am–5 pm", open: true,
    detail: "Imaging appointments. A facility can review the referral before accepting a real imaging booking.",
    services: [{ name: "X-ray", fee: 8000 }, { name: "CT scan", fee: 45000 }, { name: "MRI scan", fee: 75000 }],
  },
  {
    id: "ikeja-pharmacy", category: "Pharmacy", name: "Ikeja Sample Pharmacy", area: "Ikeja",
    hours: "Daily, 9 am–7 pm", open: true,
    detail: "Use a sample prescription to demonstrate pharmacy review, stock confirmation, payment and courier handoff.",
    services: [{ name: "Sample prescription delivery", fee: 6500 }, { name: "Sample prescription pickup", fee: 5000 }],
  },
] satisfies Array<{
  id: string; category: Category; name: string; area: typeof areas[number];
  hours: string; open: boolean; detail: string; services: { name: string; fee: number }[];
}>;

export const appointmentSteps = ["Request sent", "Facility confirmed", "Demo payment recorded", "Checked in"] as const;
export const homeSteps = ["Request sent", "Lab confirmed", "Demo payment recorded", "Sample collected"] as const;
export const deliverySteps = ["Sample prescription sent", "Pharmacy reviewed and confirmed stock", "Demo payment recorded", "Courier collected", "Delivered"] as const;
export const pickupSteps = ["Sample prescription sent", "Pharmacy reviewed and confirmed stock", "Demo payment recorded", "Collected at pharmacy"] as const;
