import {
  LayoutDashboard, ShoppingBag, ShoppingCart, Users, Boxes,
  Tags, TicketPercent, Star, Megaphone, BarChart3, FileText,
  Truck, CreditCard, Headset, UserCog, Settings, Image,
  PackageSearch, ShieldCheck
} from "lucide-react"

export const adminNavigation = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
      { label: "Analytics", path: "/admin/analytics", icon: BarChart3 },
      { label: "Reports", path: "/admin/reports", icon: FileText }
    ]
  },
  {
    title: "COMMERCE",
    items: [
      { label: "Products", path: "/admin/products", icon: ShoppingBag },
      { label: "Orders", path: "/admin/orders", icon: ShoppingCart },
      { label: "Customers", path: "/admin/customers", icon: Users },
      { label: "Inventory", path: "/admin/inventory", icon: Boxes },
      { label: "Categories", path: "/admin/categories", icon: Tags },
      { label: "Discounts", path: "/admin/discounts", icon: TicketPercent },
      { label: "Reviews", path: "/admin/reviews", icon: Star }
    ]
  },
  {
    title: "GROWTH & CONTENT",
    items: [
      { label: "Marketing", path: "/admin/marketing", icon: Megaphone },
      { label: "Banners & Media", path: "/admin/content", icon: Image }
    ]
  },
  {
    title: "OPERATIONS",
    items: [
      { label: "Shipping", path: "/admin/shipping", icon: Truck },
      { label: "Payments", path: "/admin/payments", icon: CreditCard },
      { label: "Support", path: "/admin/support", icon: Headset },
      { label: "Returns", path: "/admin/returns", icon: PackageSearch }
    ]
  },
  {
    title: "ADMINISTRATION",
    items: [
      { label: "Staff & Roles", path: "/admin/staff", icon: UserCog },
      { label: "Activity Logs", path: "/admin/activity", icon: ShieldCheck },
      { label: "Settings", path: "/admin/settings", icon: Settings }
    ]
  }
]
