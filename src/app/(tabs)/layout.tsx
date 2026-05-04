import { TabBar } from "@/components/ui/TabBar";

export default function TabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-[100dvh] bg-black pb-[78px]">
      {children}
      <TabBar />
    </div>
  );
}
