// Infeworks — nationwide field footprint (corporate portfolio 2026, "18 Governorates").
// Governorate / city centroids only, never a precise facility position. These points
// show where the company has mobilized; published project dossiers are plotted
// separately from the catalogue and stay the only clickable markers on the map.

import type { Bi } from "./sectors";

export type FootprintSite = {
  id: string;
  lat: number;
  lng: number;
  place: Bi;
  governorate: Bi;
};

export const FOOTPRINT_SITES: FootprintSite[] = [
  // Cairo, Delta & North Coast
  {
    id: "new-capital",
    lat: 30.02,
    lng: 31.7,
    place: { en: "New Administrative Capital (R3)", ar: "العاصمة الإدارية الجديدة (R3)" },
    governorate: { en: "Cairo", ar: "القاهرة" },
  },
  {
    id: "el-shorouk",
    lat: 30.13,
    lng: 31.6,
    place: { en: "El-Shorouk", ar: "الشروق" },
    governorate: { en: "Cairo", ar: "القاهرة" },
  },
  {
    id: "sadat-city",
    lat: 30.38,
    lng: 30.52,
    place: { en: "Sadat City", ar: "مدينة السادات" },
    governorate: { en: "Menoufia", ar: "المنوفية" },
  },
  {
    id: "shubra-shehab-tukh",
    lat: 30.33,
    lng: 31.21,
    place: { en: "Shubra Shehab & Tukh", ar: "شبرا شهاب وطوخ" },
    governorate: { en: "Qalyubia", ar: "القليوبية" },
  },
  {
    id: "ameriya",
    lat: 30.99,
    lng: 29.83,
    place: { en: "Ameriya", ar: "العامرية" },
    governorate: { en: "Alexandria", ar: "الإسكندرية" },
  },
  {
    id: "el-hamam",
    lat: 30.83,
    lng: 29.39,
    place: { en: "El-Hamam & North Coast", ar: "الحمام والساحل الشمالي" },
    governorate: { en: "Matrouh", ar: "مطروح" },
  },
  {
    id: "wadi-el-natrun",
    lat: 30.43,
    lng: 30.33,
    place: { en: "Wadi El-Natrun", ar: "وادي النطرون" },
    governorate: { en: "Beheira", ar: "البحيرة" },
  },
  {
    id: "abu-el-matamir",
    lat: 30.91,
    lng: 30.17,
    place: { en: "Abu El-Matamir", ar: "أبو المطامير" },
    governorate: { en: "Beheira", ar: "البحيرة" },
  },
  {
    id: "kafr-el-sheikh",
    lat: 31.2,
    lng: 30.8,
    place: { en: "West Kafr El-Sheikh", ar: "غرب كفر الشيخ" },
    governorate: { en: "Kafr El-Sheikh", ar: "كفر الشيخ" },
  },
  {
    id: "port-said",
    lat: 31.26,
    lng: 32.3,
    place: { en: "Port Said", ar: "بورسعيد" },
    governorate: { en: "Port Said", ar: "بورسعيد" },
  },
  // Sinai Peninsula & Red Sea
  {
    id: "el-arish",
    lat: 31.08,
    lng: 33.83,
    place: { en: "El-Arish Airport Corridor", ar: "محور مطار العريش" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "new-rafah",
    lat: 31.24,
    lng: 34.18,
    place: { en: "New Rafah", ar: "رفح الجديدة" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "al-salam-city",
    lat: 31.25,
    lng: 34.15,
    place: { en: "Al-Salam City", ar: "مدينة السلام" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "bir-el-abd",
    lat: 31.02,
    lng: 33.01,
    place: { en: "Bir El-Abd", ar: "بئر العبد" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "ras-sudr",
    lat: 29.59,
    lng: 32.71,
    place: { en: "Ras Sudr", ar: "رأس سدر" },
    governorate: { en: "South Sinai", ar: "جنوب سيناء" },
  },
  {
    id: "nuweiba",
    lat: 29.03,
    lng: 34.66,
    place: { en: "Nuweiba", ar: "نويبع" },
    governorate: { en: "South Sinai", ar: "جنوب سيناء" },
  },
  {
    id: "safaga",
    lat: 26.75,
    lng: 33.94,
    place: { en: "Safaga–Qena Regional Corridor", ar: "محور سفاجا – قنا" },
    governorate: { en: "Red Sea", ar: "البحر الأحمر" },
  },
  // Upper Egypt & Western Desert
  {
    id: "qibli-qarun",
    lat: 29.42,
    lng: 30.55,
    place: { en: "Qibli Qarun", ar: "قبلي قارون" },
    governorate: { en: "Fayoum", ar: "الفيوم" },
  },
  {
    id: "beni-suef",
    lat: 29.07,
    lng: 31.1,
    place: { en: "Beni Suef", ar: "بني سويف" },
    governorate: { en: "Beni Suef", ar: "بني سويف" },
  },
  {
    id: "minya",
    lat: 28.1,
    lng: 30.75,
    place: { en: "Minya", ar: "المنيا" },
    governorate: { en: "Minya", ar: "المنيا" },
  },
  {
    id: "dar-el-salam",
    lat: 26.56,
    lng: 31.7,
    place: { en: "Dar El-Salam / Awlad El-Sheikh", ar: "دار السلام / أولاد الشيخ" },
    governorate: { en: "Sohag", ar: "سوهاج" },
  },
  {
    id: "nagaa-hammadi",
    lat: 26.05,
    lng: 32.24,
    place: { en: "Nagaa Hammadi", ar: "نجع حمادي" },
    governorate: { en: "Qena", ar: "قنا" },
  },
  {
    id: "abu-el-rish",
    lat: 24.15,
    lng: 32.88,
    place: { en: "Abu El-Rish Bahary", ar: "أبو الريش بحري" },
    governorate: { en: "Aswan", ar: "أسوان" },
  },
  {
    id: "toshka",
    lat: 22.58,
    lng: 31.53,
    place: { en: "Toshka", ar: "توشكى" },
    governorate: { en: "Aswan", ar: "أسوان" },
  },
  {
    id: "east-owinat",
    lat: 22.6,
    lng: 28.7,
    place: { en: "East Owinat", ar: "شرق العوينات" },
    governorate: { en: "New Valley", ar: "الوادي الجديد" },
  },
  {
    id: "abu-minqar",
    lat: 26.5,
    lng: 27.6,
    place: { en: "Abu Minqar", ar: "أبو منقار" },
    governorate: { en: "New Valley", ar: "الوادي الجديد" },
  },
];

export const FOOTPRINT_GOVERNORATE_COUNT = new Set(FOOTPRINT_SITES.map((s) => s.governorate.en))
  .size;
