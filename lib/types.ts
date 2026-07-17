export type AnimationName =
  | "none"
  | "fade"
  | "rise"
  | "zoom"
  | "float"
  | "spin"
  | "flip"
  | "marquee";

export type CanvasElementType = "text" | "image" | "button" | "logo" | "shape";

export interface ResponsivePosition {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fontSize?: number;
}

export interface CanvasElement {
  id: string;
  type: CanvasElementType;
  name: string;
  content?: string;
  src?: string;
  href?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  color?: string;
  background?: string;
  borderColor?: string;
  borderRadius?: number;
  fontSize?: number;
  fontWeight?: number;
  align?: "left" | "center" | "right";
  animation: AnimationName;
  animationDuration?: number;
  mobile?: ResponsivePosition;
}

export type SectionType =
  | "hero"
  | "categoryGrid"
  | "productGrid"
  | "preorderPromo"
  | "mediaBanner"
  | "marquee"
  | "customCanvas"
  | "newsletter"
  | "spacer";

export interface SiteSection {
  id: string;
  type: SectionType;
  name: string;
  enabled: boolean;
  order: number;
  background?: string;
  textColor?: string;
  minHeight?: number;
  paddingY?: number;
  title?: string;
  subtitle?: string;
  body?: string;
  image?: string;
  video?: string;
  buttonLabel?: string;
  buttonHref?: string;
  productLimit?: number;
  categoryIds?: string[];
  elements?: CanvasElement[];
  settings?: Record<string, string | number | boolean | string[]>;
}

export interface HeaderConfig {
  promoEnabled: boolean;
  promoText: string;
  background: string;
  textColor: string;
  height: number;
  sticky: boolean;
  menuItems: Array<{ label: string; href: string }>;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
    animationEnabled: boolean;
    animation: "flipY" | "spin" | "float" | "none";
    duration: number;
  };
}

export interface FooterConfig {
  statement: string;
  logoSrc: string;
  giantWord: string;
  email: string;
  vipTitle: string;
  vipBody: string;
  vipHref: string;
  columns: Array<{
    title: string;
    links: Array<{ label: string; href: string }>;
  }>;
  socials: Array<{ label: string; href: string }>;
}

export interface ThemeConfig {
  background: string;
  foreground: string;
  muted: string;
  surface: string;
  accent: string;
  radius: number;
  fontHeading: string;
  fontBody: string;
}

export interface ContactConfig {
  whatsapp: string;
  email: string;
  instagram: string;
  tiktok: string;
  supportText: string;
}

export interface PolicyConfig {
  slug: string;
  title: string;
  content: string;
}

export interface SiteConfig {
  id: "main";
  brandName: string;
  slogan: string;
  description: string;
  theme: ThemeConfig;
  header: HeaderConfig;
  footer: FooterConfig;
  contacts: ContactConfig;
  policies: PolicyConfig[];
  sections: SiteSection[];
  loader: {
    enabled: boolean;
    logoSrc: string;
    duration: number;
    effect: "draw" | "mask" | "scale" | "split";
    onlyFirstVisit: boolean;
  };
  features: {
    preorders: boolean;
    coupons: boolean;
    reviews: boolean;
    wishlist: boolean;
    search: boolean;
  };
  updatedAt?: string;
}

export interface ProductVariant {
  id: string;
  color: string;
  colorHex?: string;
  size: string;
  sku: string;
  stock: number;
  price?: number;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  video?: string;
  colors: string[];
  sizes: string[];
  variants: ProductVariant[];
  stock: number;
  sold: number;
  rating: number;
  badge?: string;
  active: boolean;
  featured: boolean;
  isPreorder: boolean;
  preorderMessage?: string;
  preorderEta?: string;
  sourceUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

export interface PreorderOrder {
  id: string;
  userId: string;
  userEmail: string;
  productId: string;
  productName: string;
  color: string;
  size: string;
  quantity: number;
  notes?: string;
  status: "requested" | "quoted" | "awaiting-payment" | "ordered" | "received" | "cancelled";
  couponCode?: string;
  createdAt: string;
}
