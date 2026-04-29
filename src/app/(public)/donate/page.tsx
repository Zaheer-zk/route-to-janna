import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DonatePage() {
  return (
    <SimplePage
      title="Donate"
      description="Support the institute. This donation is not for zakat."
    >
      <div className="max-w-md space-y-4">
        <Input placeholder="Amount in INR" type="number" />
        <Button>Proceed with Razorpay</Button>
      </div>
    </SimplePage>
  );
}
