import {
  Search, MapPin, Briefcase, Clock, IndianRupee, Bookmark, ArrowRight, Check, Upload, FileText, Zap, ShieldCheck, TrendingUp,
  Heart, Mail, Menu, X, Calendar, Building2, Users, Link2, Share2, GraduationCap, LayoutDashboard, Pencil, Settings, LogOut,
  Inbox, Sparkles, Trash2, ExternalLink, Eye, EyeOff, Plus, Download, Phone, MessageCircle, ChevronLeft, ChevronRight, Image as ImageIcon,
  Star, Globe, Megaphone, Newspaper, Layers, BadgeCheck, CircleCheck, CircleAlert, House, Send, ChartColumn, Power, Target, LayoutGrid,
  Rocket, ArrowUpRight, Copy, UserCheck, ChevronDown, Handshake, ListChecks,
} from 'lucide-react';

// Single place that maps our icon names to Lucide icons.
const MAP = {
  search: Search, pin: MapPin, briefcase: Briefcase, clock: Clock, rupee: IndianRupee, bookmark: Bookmark, arrow: ArrowRight,
  check: Check, upload: Upload, file: FileText, zap: Zap, shield: ShieldCheck, trend: TrendingUp, heart: Heart, mail: Mail,
  menu: Menu, x: X, calendar: Calendar, building: Building2, users: Users, link: Link2, share: Share2, grad: GraduationCap,
  grid: LayoutDashboard, edit: Pencil, settings: Settings, logout: LogOut, inbox: Inbox, sparkle: Sparkles, trash: Trash2,
  external: ExternalLink, eye: Eye, eyeoff: EyeOff, plus: Plus, download: Download, phone: Phone, whatsapp: MessageCircle,
  left: ChevronLeft, right: ChevronRight, image: ImageIcon, star: Star, globe: Globe, megaphone: Megaphone, news: Newspaper,
  layers: Layers, badge: BadgeCheck, ok: CircleCheck, alert: CircleAlert, home: House, send: Send, chart: ChartColumn, power: Power,
  target: Target, tiles: LayoutGrid, rocket: Rocket, up: ArrowUpRight, copy: Copy, user: UserCheck, down: ChevronDown, handshake: Handshake, checks: ListChecks,
};

export default function Icon({ name, size = 16, className = '', strokeWidth = 2, ...rest }) {
  const C = MAP[name];
  if (!C) return null;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" {...rest} />;
}
