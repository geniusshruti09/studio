
"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useNotificationStore } from "@/hooks/use-notification-store";
import { LineChart, Bell, Settings, X, Bug } from "lucide-react";

const notifications = [
    {
        icon: Bug,
        title: "Pest Attack Alert: Aphids",
        description: "Aphids detected in your north field. Immediate action recommended.",
        time: "2m ago",
    },
    {
        icon: LineChart,
        title: "Tomato Prices Up in Bhubaneswar",
        description: "Price increased by 8% today. Good time to sell.",
        time: "5m ago",
    },
    {
        icon: Bell,
        title: "New Post in Community",
        description: "Ramesh K. shared an update on wheat crops.",
        time: "1h ago",
    },
    {
        icon: LineChart,
        title: "Potato Prices Stable",
        description: "Prices in Cuttack Mandi are holding steady.",
        time: "3h ago",
    },
];


export function NotificationSidebar() {
  const { isOpen, close } = useNotificationStore();

  return (
    <Sheet open={isOpen} onOpenChange={close}>
      <SheetContent className="flex flex-col">
        <SheetHeader className="pr-10">
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>
            View recent updates from your farm and community.
          </SheetDescription>
        </SheetHeader>
        <Separator />
        
        <div className="flex-grow overflow-y-auto -mx-6 px-6 py-4">
            <div className="space-y-4">
                {notifications.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <div className={`p-2 rounded-full mt-1 ${item.icon === Bug ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
                            <item.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-grow">
                            <p className="font-semibold">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <p className="text-xs text-muted-foreground flex-shrink-0">{item.time}</p>
                    </div>
                ))}
            </div>
        </div>
        
        <Separator />
        <div className="py-4">
            <h3 className="font-semibold mb-2 flex items-center gap-2"><Settings className="h-4 w-4"/> Notification Settings</h3>
            <div className="flex items-center justify-between">
                <Label htmlFor="pest-alerts" className="font-normal">Pest Attack Alerts</Label>
                <Switch id="pest-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between mt-2">
                <Label htmlFor="price-alerts" className="font-normal">Market Price Alerts</Label>
                <Switch id="price-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between mt-2">
                <Label htmlFor="community-alerts" className="font-normal">Community Posts</Label>
                <Switch id="community-alerts" defaultChecked/>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
