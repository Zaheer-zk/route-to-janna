import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  return (
    <SimplePage
      title="Checkout"
      description="Collect student details and create a Razorpay order for course enrollment."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/courses" label="Back to courses" />
      </div>
      <Button>Pay with Razorpay</Button>
    </SimplePage>
  );
}
