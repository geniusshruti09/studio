
import CommunityClient from "./client";

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          Farmer Community
        </h1>
        <p className="text-muted-foreground">
          Connect with other farmers, share tips, and get advice.
        </p>
      </div>
      <CommunityClient />
    </div>
  );
}
