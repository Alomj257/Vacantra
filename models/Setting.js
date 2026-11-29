import mongoose from 'mongoose';

// Single document (key: "site") holding all admin-editable site settings.
const S = (d = '') => ({ type: String, default: d });
const SettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    siteName: S('Vacantra'),
    tagline: S('Where Opportunity Meets Ambition'),
    contactEmail: S('info.vacantra@gmail.com'),
    contactPhone: S('+917086955187'),
    address: S('Kolkata, West Bengal, India'),
    officeHours: S('Mon to Sat, 10:00 AM to 6:00 PM IST'),

    // Ads: master switch + two reserved placements (inline, sidebar), each assigned to a provider.
    showVisitorCount: { type: Boolean, default: false },
    adsVisible: { type: Boolean, default: true },
    showPlaceholders: { type: Boolean, default: true },
    inlineProvider: S('adsense'), // adsense | adsterra | off
    sidebarProvider: S('adsterra'),

    adsenseEnabled: { type: Boolean, default: false },
    adsenseClient: S(), // ca-pub-XXXXXXXXXXXXXXXX
    slotInline: S(),
    slotSidebar: S(),
    adsTxt: S(),

    adsterraInlineCode: S(),
    adsterraInlineW: { type: Number, default: 728 },
    adsterraInlineH: { type: Number, default: 90 },
    adsterraSidebarCode: S(),
    adsterraSidebarW: { type: Number, default: 300 },
    adsterraSidebarH: { type: Number, default: 250 },

    gaId: S(),
    googleVerification: S(),
    linkedin: S(), twitter: S(), facebook: S(), instagram: S(), youtube: S(), telegram: S(),
  },
  { timestamps: true }
);

export default mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
