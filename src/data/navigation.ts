export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Board / Leadership", href: "/about#leadership" },
      { label: "Advisor", href: "/about#advisor" },
      { label: "Mission", href: "/about#mission" },
      { label: "Contact", href: "/about#contact" }
    ]
  },
  {
    label: "Events",
    href: "/events",
    children: [
      { label: "Meeting Calendar", href: "/events#calendar" },
      { label: "Meeting Recaps", href: "/events#recaps" },
      { label: "Upcoming Events", href: "/events#upcoming" }
    ]
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "What We Do Slides", href: "/resources#why" },
      { label: "Beginner Guide", href: "/resources#beginner" },
      { label: "Strategy Slides", href: "/resources#strategy" }
    ]
  }
];
