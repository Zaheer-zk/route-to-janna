import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  return (
    <SimplePage
      title="Checkout"
      description="Collect student details and create a Razorpay order for course enrollment."
    >
      <Button>Pay with Razorpay</Button>
    </SimplePage>
  );
}
