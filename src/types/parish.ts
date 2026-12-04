export interface ParishInfo {
    name: string;
    shortName: string;
    locationTag: string;
    fullAddress: string;
    archdiocese: string;
    parishPriest: string;
    introVideoYouTubeId: string;
    officeHours: string;
    phone: string;
    whatsappNumber: string; // International format without '+', e.g. "2348000000000"
    email: string;
    mapEmbedUrl: string;
    socials: {
        facebook: string;
        instagram: string;
        youtube: string;
        whatsappGroup: string;
    };
}

export interface MassScheduleCategory {
    id: string;
    category:
    | "Sunday Masses"
    | "Weekday Masses"
    | "Saturday"
    | "Confession & Benediction"
    | "Holy Days & Devotions";
    subtitle?: string;
    items: {
        dayOrLabel: string;
        time: string;
        notes?: string;
    }[];
}

export interface SacramentGuide {
    slug: "baptism" | "communion" | "confirmation" | "matrimony" | "anointing" | "rcia";
    title: string;
    summary: string;
    requirements: string[];
    scheduleNote: string;
}

export interface LeaderProfile {
    id: string;
    name: string;
    role: string;
    category: "Clergy" | "Parish Pastoral Council";
    photoUrl?: string;
    quoteOrBio?: string;
}

export interface ParishGroup {
    id: string;
    name: string;
    acronym?: string;
    category: "Statutory Bodies" | "Liturgical" | "Pious Societies";
    meetingDayTime: string;
    venue: string;
    description: string;
}

export interface ParishInstitution {
    id: string;
    type: "School" | "Clinic" | "Adoration Chapel" | "Outstation";
    name: string;
    description: string;
    status: "Updating Soon" | "Active";
}

export interface GivingAccount {
    id: string;
    purpose:
    | "Tithe & Presbytery Account"
    | "Parish Harvest Account"
    | "Parish Project Account"
    | "Offertory & Tithe"
    | "Building & Project Fund"
    | "Harvest & Thanksgiving"
    | "Mass Stipends & Intentions";
    description: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
}

export interface HomilyItem {
    id: string;
    title: string;
    date: string;
    liturgicalSunday: string;
    preacher: string;
    youtubeId: string;
    scriptureReadings: string[];
    aiTakeaways: [string, string, string];
}

export interface BulletinItem {
    id: string;
    title: string;
    sundayDate: string;
    pdfUrl: string;
    urgentNotices: string[];
}