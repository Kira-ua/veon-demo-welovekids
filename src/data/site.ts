import { asset, srcset } from "./asset";
// Facts only from veon/client.json and audit/notes/home-text.txt. Nothing invented.
export const phones = [
  { label: "098 118 81 11", href: "tel:+380981188111" },
  { label: "067 270 45 72", href: "tel:+380672704572" },
] as const;

export const email = { label: "welovekids.lviv@gmail.com", href: "mailto:welovekids.lviv@gmail.com" };

export const messengers = [
  { icon: "viber", label: "Viber", href: "viber://chat?number=380981188111" },
  { icon: "whatsapp", label: "WhatsApp", href: "https://wa.me/380981188111" },
  { icon: "telegram", label: "Telegram", href: "https://t.me/we_love_kids" },
  { icon: "messenger", label: "Messenger", href: "https://m.me/WeLoveKIDSLviv" },
] as const;

export const socials = [
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/we_love_kids_lviv/" },
  { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/WeLoveKIDSLviv" },
  { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UCMN2EYJkqlNFzSAz8q6HgRA" },
  { icon: "telegram", label: "Telegram", href: "https://t.me/we_love_kids" },
] as const;

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const wa = (addr: string) => `https://wa.me/380981188111?text=${encodeURIComponent(`Добрий день! Хочу записатися на екскурсію: ${addr}`)}`;

export interface Location {
  id: string; street: string; city: string; landmark?: string; open: boolean;
  photo?: { src: string; srcset?: string; w: number; h: number; alt: string };
  map: string; book: string; group: "Львів" | "Сокільники";
}

export const locations: Location[] = [
  {
    id: "zelena", street: "Зелена, 204Б", city: "Львів", landmark: "ЖК «Авалон»", open: true, group: "Львів",
    photo: { src: asset("/img/zelena.webp"), srcset: srcset("/img/zelena-320.webp 320w, /img/zelena.webp 462w"), w: 462, h: 578, alt: "Хол садка на Зеленій, 204Б з об'ємними літерами WE LOVE KIDS і короною на стіні" },
    map: map("Львів, вулиця Зелена, 204Б"), book: wa("вул. Зелена, 204Б"),
  },
  {
    id: "kozyka", street: "М. Козика, 6", city: "Львів", landmark: "бічна Личаківської", open: true, group: "Львів",
    photo: { src: asset("/img/kozyka.webp"), w: 344, h: 430, alt: "Вихователька з малюком за білим столиком у світлій кімнаті садка на М. Козика, 6" },
    map: map("Львів, вулиця Михайла Козика, 6"), book: wa("вул. М. Козика, 6"),
  },
  {
    id: "rudnytskoho", street: "Рудницького, 7А", city: "Львів", open: false, group: "Львів",
    map: map("Львів, вулиця Рудницького, 7А"), book: wa("вул. Рудницького, 7А"),
  },
  {
    id: "zaporizka", street: "Запорізька, 9А", city: "Львів", open: false, group: "Львів",
    map: map("Львів, вулиця Запорізька, 9А"), book: wa("вул. Запорізька, 9А"),
  },
  {
    id: "sokilnyky", street: "Шептицького, 2", city: "Сокільники", open: true, group: "Сокільники",
    photo: { src: asset("/img/sokilnyky.webp"), srcset: srcset("/img/sokilnyky-320.webp 320w, /img/sokilnyky.webp 448w"), w: 448, h: 560, alt: "Будинок садка в Сокільниках на вулиці Шептицького, 2: двоповерховий будинок з подвір'ям" },
    map: map("Сокільники, вулиця Шептицького, 2"), book: wa("с. Сокільники, вул. Шептицького, 2"),
  },
];

export const team = [
  { name: "Ірина", photo: asset("/img/team-iryna.webp") },
  { name: "Марія", photo: asset("/img/team-mariia.webp") },
  { name: "Наталя", photo: asset("/img/team-natalia.webp") },
  { name: "Роксолана", photo: asset("/img/team-roksolana.webp") },
  { name: "Марта", photo: asset("/img/team-marta.webp") },
  { name: "Оля", photo: asset("/img/team-olia.webp") },
  { name: "Софія" },
  { name: "Зоряна" },
] as { name: string; photo?: string }[];

export const nav = [
  { href: "#lokatsii", label: "Локації" },
  { href: "#tsiny", label: "Ціни" },
  { href: "#bezpeka", label: "Безпека" },
  { href: "#den", label: "Програма" },
  { href: "#komanda", label: "Команда" },
];
