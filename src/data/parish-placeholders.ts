import {
    ParishInfo,
    MassScheduleCategory,
    SacramentGuide,
    LeaderProfile,
    ParishGroup,
    ParishInstitution,
    GivingAccount,
    HomilyItem,
    BulletinItem,
} from "@/types/parish";

export const PARISH_INFO: ParishInfo = {
    name: "Holy Spirit Catholic Church",
    shortName: "Holy Spirit Parish",
    locationTag: "Kubwa byazhin Across, Abuja, FCT",
    fullAddress: "byazhin Across, Kubwa, Bwari Area Council, Abuja, FCT, Nigeria",
    archdiocese: "Catholic Archdiocese of Abuja",
    parishPriest: "Rev. Fr. Leo Kor",
    introVideoYouTubeId: "dQw4w9WgXcQ", // Replace with Parish Welcome Video ID
    officeHours: "Tuesday – Friday: 9:00 AM – 3:00 PM (Closed Mondays)",
    phone: "+234 800 000 0000",
    whatsappNumber: "2348000000000",
    email: "parishoffice@holyspiritkubwa.org",
    mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31514.123456789!2d7.3200!3d9.1500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e7428382315f5%3A0x8e83b6b33c3b50b5!2sKubwa%2C%20Abuja!5e0!3m2!1sen!2sng!4v1700000000000",
    socials: {
        facebook: "https://facebook.com",
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        whatsappGroup: "https://chat.whatsapp.com",
    },
};

export const MASS_SCHEDULES: MassScheduleCategory[] = [
    {
        id: "sunday",
        category: "Sunday Masses",
        subtitle: "Lord's Day Eucharistic Celebrations",
        items: [
            { dayOrLabel: "First Mass", time: "6:30 AM", notes: "Morning Devotion begins at 6:00 AM" },
            { dayOrLabel: "Second Mass", time: "8:30 AM", notes: "Family & Youth Mass" },
            { dayOrLabel: "Third Mass", time: "10:30 AM", notes: "High Mass / Choir Celebration" },
            { dayOrLabel: "Evening Mass", time: "6:00 PM", notes: "Quiet Evening Liturgy" },
        ],
    },
    {
        id: "weekday",
        category: "Weekday Masses",
        subtitle: "Monday – Friday",
        items: [
            { dayOrLabel: "Monday – Friday (Morning)", time: "6:30 AM", notes: "Lauds at 6:10 AM" },
            { dayOrLabel: "Wednesday & Friday (Evening)", time: "6:00 PM", notes: "Followed by Parish Novena" },
        ],
    },
    {
        id: "saturday",
        category: "Saturday",
        items: [
            { dayOrLabel: "Morning Mass", time: "7:00 AM", notes: "Votive Mass of the Blessed Virgin Mary" },
            { dayOrLabel: "Infant Baptism", time: "8:30 AM", notes: "1st & 3rd Saturdays (Pre-registration required)" },
        ],
    },
    {
        id: "confession-benediction",
        category: "Confession & Benediction",
        items: [
            { dayOrLabel: "Sacrament of Reconciliation", time: "Saturdays 4:30 PM – 5:45 PM", notes: "Also available 30 mins before Sunday Masses or by appointment" },
            { dayOrLabel: "Eucharistic Adoration & Benediction", time: "Thursdays 5:00 PM – 6:30 PM", notes: "Main Parish Church" },
            { dayOrLabel: "First Friday All-Night Vigil", time: "10:00 PM – 4:00 AM", notes: "Every First Friday of the Month" },
        ],
    },
    {
        id: "holy-days",
        category: "Holy Days & Devotions",
        items: [
            { dayOrLabel: "Holy Days of Obligation", time: "6:30 AM & 6:00 PM", notes: "Check weekly bulletin for solemnity adjustments" },
            { dayOrLabel: "Novena to the Holy Spirit", time: "Fridays 5:30 PM" },
            { dayOrLabel: "Block Rosary Crusade", time: "Daily 6:30 PM", notes: "Across designated Kubwa byazhin zones" },
        ],
    },
];

export const SACRAMENT_GUIDES: SacramentGuide[] = [
    {
        slug: "baptism",
        title: "Infant & Child Baptism",
        summary: "Welcoming children into the family of God and the Catholic Church.",
        requirements: [
            "Copy of child's birth certificate.",
            "Parents must be registered, practicing parishioners (or present a letter of permission from their home parish).",
            "Godparents must be confirmed, practicing Catholics in good standing.",
            "Completion of the mandatory pre-baptismal instruction class.",
        ],
        scheduleNote: "Baptisms hold on the 1st and 3rd Saturdays of every month at 8:30 AM. Register at the Parish Office at least 2 weeks prior.",
    },
    {
        slug: "communion",
        title: "First Holy Communion",
        summary: "Receiving the Body and Blood of Christ in the Most Holy Eucharist.",
        requirements: [
            "Candidate must be at least 8 years old (Primary 3 or above).",
            "Valid Catholic Baptismal Certificate.",
            "Regular attendance at Sunday Catechism classes for the prescribed academic session.",
        ],
        scheduleNote: "Catechism registration opens every September. Classes hold Saturdays (9:00 AM) and Sundays (4:00 PM).",
    },
    {
        slug: "confirmation",
        title: "Confirmation",
        summary: "Strengthening baptized youth and adults with the gifts of the Holy Spirit.",
        requirements: [
            "Baptismal and First Holy Communion certificates.",
            "Completion of the 2-year Archdiocesan Confirmation Catechism curriculum.",
            "Selection of a confirmed Catholic sponsor.",
        ],
        scheduleNote: "Administered annually by the Archbishop of Abuja or his delegate.",
    },
    {
        slug: "matrimony",
        title: "Holy Matrimony",
        summary: "Covenant of lifelong love between a baptized man and woman.",
        requirements: [
            "Notice must be given to the Parish Priest at least 6 months before the proposed wedding date.",
            "Recent Baptismal Certificates (issued within 6 months) with 'Free to Marry' notation.",
            "Completion of the Archdiocesan Pre-Marriage Course.",
            "Publication of Banns of Marriage for three consecutive Sundays.",
        ],
        scheduleNote: "Book an initial interview with Rev. Fr. Leo Kor during Parish Office hours.",
    },
    {
        slug: "anointing",
        title: "Anointing of the Sick",
        summary: "Spiritual strength, peace, and healing grace for the seriously ill or elderly.",
        requirements: [
            "Available to any baptized Catholic facing serious illness, surgery, or advanced age.",
            "Family members should contact the Parish Office promptly—do not wait until the final moments.",
        ],
        scheduleNote: "Emergency sick calls are attended to 24/7 via the Parish Office phone/WhatsApp.",
    },
    {
        slug: "rcia",
        title: "RCIA (Adult Initiation)",
        summary: "Rite of Christian Initiation of Adults for non-Catholics or baptized adults seeking full communion.",
        requirements: [
            "Open to all adults inquiring about the Catholic faith.",
            "No prior religious background required.",
        ],
        scheduleNote: "Sessions hold every Sunday at 4:00 PM in the Parish Hall.",
    },
];

export const CLERGY_AND_LEADERSHIP: LeaderProfile[] = [
    {
        id: "fr-leo-kor",
        name: "Rev. Fr. Leo Kor",
        role: "Parish Priest",
        category: "Clergy",
        quoteOrBio: "Shepherding the faithful of Holy Spirit Catholic Church, Kubwa byazhin Across in faith, service, and evangelization.",
    },
    {
        id: "assistant-priest-placeholder",
        name: "Assistant Parish Priest",
        role: "Vicar / Assistant Priest (To be updated)",
        category: "Clergy",
        quoteOrBio: "Supporting liturgical celebrations, youth formation, and pastoral outreach.",
    },
    {
        id: "ppc-vice-chair",
        name: "PPC Vice Chairman",
        role: "Vice Chairman, Parish Pastoral Council",
        category: "Parish Pastoral Council",
        quoteOrBio: "Coordinating lay apostolate initiatives and parish pastoral planning.",
    },
    {
        id: "ppc-secretary",
        name: "PPC Secretary",
        role: "Secretary, Parish Pastoral Council",
        category: "Parish Pastoral Council",
        quoteOrBio: "Parish council administration and community communications.",
    },
    {
        id: "laity-chair",
        name: "Parish Laity Council Chairman",
        role: "Chairman, Parish Laity Council",
        category: "Parish Pastoral Council",
        quoteOrBio: "Uniting all statutory bodies, societies, and pious associations.",
    },
];

export const GROUPS_AND_SOCIETIES: ParishGroup[] = [
    {
        id: "cmo",
        name: "Catholic Men Organization",
        acronym: "CMO",
        category: "Statutory Bodies",
        meetingDayTime: "1st Sunday of the Month • After 8:30 AM Mass",
        venue: "Parish Hall",
        description: "Fostering spiritual growth, family leadership, and parish infrastructure support among Catholic men.",
    },
    {
        id: "cwo",
        name: "Catholic Women Organization",
        acronym: "CWO",
        category: "Statutory Bodies",
        meetingDayTime: "2nd Sunday of the Month • After 8:30 AM Mass",
        venue: "Parish Hall",
        description: "Uniting Catholic women in prayer, charity, family welfare, and active parish service.",
    },
    {
        id: "cyon",
        name: "Catholic Youth Organization of Nigeria",
        acronym: "CYON",
        category: "Statutory Bodies",
        meetingDayTime: "3rd Sunday of the Month • 4:00 PM",
        venue: "Youth Center / Parish Grounds",
        description: "Empowering young Catholics spiritually, socially, and morally in Kubwa byazhin Across.",
    },
    {
        id: "choir",
        name: "Parish Liturgical Choir",
        category: "Liturgical",
        meetingDayTime: "Thursdays 6:30 PM & Saturdays 4:30 PM",
        venue: "Church Gallery / Choir Stand",
        description: "Leading sacred music and congregational singing during Sunday and festive liturgies.",
    },
    {
        id: "lectors",
        name: "Board of Lectors",
        category: "Liturgical",
        meetingDayTime: "Saturdays • 5:00 PM",
        venue: "Main Church",
        description: "Proclaiming the Sacred Scriptures with clarity, reverence, and preparation at Mass.",
    },
    {
        id: "altar-servers",
        name: "Association of Altar Servers",
        category: "Liturgical",
        meetingDayTime: "Saturdays • 9:30 AM",
        venue: "Sacristy / Main Church",
        description: "Training young boys and girls to assist the priest reverently at the Altar of the Lord.",
    },
    {
        id: "legion-of-mary",
        name: "Legion of Mary",
        category: "Pious Societies",
        meetingDayTime: "Sundays • 4:30 PM",
        venue: "Catechism Block",
        description: "Marian devotion, home visitation, and apostolic evangelization under the banner of Our Lady.",
    },
    {
        id: "svdp",
        name: "Society of St. Vincent de Paul",
        acronym: "SSVP",
        category: "Pious Societies",
        meetingDayTime: "Sundays • 12:00 PM",
        venue: "Parish Welfare Office",
        description: "Serving the poor, sick, and vulnerable families within our Kubwa community.",
    },
];

export const INSTITUTIONS_AND_OUTSTATIONS: ParishInstitution[] = [
    {
        id: "adoration-chapel",
        type: "Adoration Chapel",
        name: "Parish Perpetual Adoration Chapel",
        description: "Dedicated space for silent prayer before the Blessed Sacrament. Schedule details updating soon.",
        status: "Updating Soon",
    },
    {
        id: "parish-school",
        type: "School",
        name: "Holy Spirit Parish Nursery & Primary School",
        description: "Catholic foundational education profile and admissions guide currently being updated with parish records.",
        status: "Updating Soon",
    },
    {
        id: "outstation-1",
        type: "Outstation",
        name: "Kubwa byazhin Outstation Communities",
        description: "Outstation Mass centers and zonal coordinators information will be published shortly.",
        status: "Updating Soon",
    },
];

export const GIVING_ACCOUNTS: GivingAccount[] = [
    {
        id: "offertory",
        purpose: "Offertory & Tithe",
        description: "Sunday collections, monthly tithes, and general parish upkeep.",
        bankName: "Bank Details Updating (Parish Confirmation)",
        accountName: "Holy Spirit Catholic Church Kubwa",
        accountNumber: "0000000001",
    },
    {
        id: "building",
        purpose: "Building & Project Fund",
        description: "Support ongoing church construction, seating, and parish hall development.",
        bankName: "Bank Details Updating (Parish Confirmation)",
        accountName: "Holy Spirit Catholic Church - Project",
        accountNumber: "0000000002",
    },
    {
        id: "harvest",
        purpose: "Harvest & Thanksgiving",
        description: "Annual Harvest Bazaar, family thanksgiving, and special bazaar levies.",
        bankName: "Bank Details Updating (Parish Confirmation)",
        accountName: "Holy Spirit Catholic Church - Harvest",
        accountNumber: "0000000003",
    },
    {
        id: "stipends",
        purpose: "Mass Stipends & Intentions",
        description: "Offerings for booked Holy Masses (Thanksgiving, Repose of Soul, Special Intentions).",
        bankName: "Bank Details Updating (Parish Confirmation)",
        accountName: "Holy Spirit Catholic Church - Mass Stipends",
        accountNumber: "0000000004",
    },
];

export const HOMILIES: HomilyItem[] = [
    {
        id: "homily-1",
        title: "Walking in the Light and Power of the Holy Spirit",
        date: "November 22, 2026",
        liturgicalSunday: "Solemnity of Our Lord Jesus Christ, King of the Universe",
        preacher: "Rev. Fr. Leo Kor",
        youtubeId: "dQw4w9WgXcQ",
        scriptureReadings: ["Daniel 7:13-14", "Revelation 1:5-8", "John 18:33-37"],
        aiTakeaways: [
            "Christ's kingship is rooted in truth, humility, and sacrificial service rather than worldly dominance.",
            "As citizens of God's Kingdom in Kubwa, our daily integrity at work and home bears witness to the Gospel.",
            "Invoking the Holy Spirit daily aligns our personal ambitions with God's sovereign will.",
        ],
    },
    {
        id: "homily-2",
        title: "Stewardship, Vigilance, and Living Ready for the Lord",
        date: "November 15, 2026",
        liturgicalSunday: "33rd Sunday in Ordinary Time",
        preacher: "Rev. Fr. Leo Kor",
        youtubeId: "dQw4w9WgXcQ",
        scriptureReadings: ["Daniel 12:1-3", "Hebrews 10:11-14, 18", "Mark 13:24-32"],
        aiTakeaways: [
            "Christian hope replaces fear of the future with faithful readiness in the present moment.",
            "Every talent and resource entrusted to us is meant to build up the Body of Christ.",
            "Regular prayer and the Sacrament of Reconciliation keep our spiritual lamps burning.",
        ],
    },
];

export const BULLETINS: BulletinItem[] = [
    {
        id: "bulletin-nov-22",
        title: "Weekly Parish Bulletin — Solemnity of Christ the King",
        sundayDate: "November 22, 2026",
        pdfUrl: "/sample-bulletin.pdf",
        urgentNotices: [
            "Parish Harvest & Thanksgiving planning committee meets this Wednesday immediately after the 6:00 PM Mass.",
            "Registration for the next Infant Baptism batch closes Friday at 2:00 PM at the Parish Office.",
            "All Society Presidents (CMO, CWO, CYON) are reminded to submit their 2027 calendar proposals to the PPC Secretary.",
        ],
    },
];