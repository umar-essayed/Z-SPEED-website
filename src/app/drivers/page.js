import DriverLandingClient from "../../components/DriverLandingClient";
import articlesData from "../../data/articles.json";

export const metadata = {
  title: "كباتن Z-SPEED | انضم كقائد توصيل وحقق دخل يومي ممتاز",
  description: "سجل ككابتن توصيل أو مندوب مع تطبيق Z-SPEED في العاصمة الإدارية الجديدة. ساعات عمل مرنة، دعم مستمر وحوافز يومية تضمن لك أعلى عائد.",
  keywords: [
    "Z-SPEED Drivers",
    "كباتن Z-SPEED",
    "وظائف توصيل العاصمة الإدارية",
    "عمل مندوب توصيل مصر",
    "تطبيق كباتن Z-SPEED",
    "توصيل طلبات العاصمة الجديدة"
  ],
  alternates: {
    canonical: "/drivers",
  },
  openGraph: {
    title: "كباتن Z-SPEED | انضم كقائد توصيل وحقق دخل يومي ممتاز",
    description: "سجل ككابتن توصيل أو مندوب مع تطبيق Z-SPEED في العاصمة الإدارية الجديدة. ساعات عمل مرنة، دعم مستمر وحوافز يومية تضمن لك أعلى عائد.",
    url: "https://www.zspeedapp.com/drivers",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Z-SPEED Driver Application",
      },
    ],
  },
};

export default function DriversPage() {
  return <DriverLandingClient articles={articlesData} />;
}
