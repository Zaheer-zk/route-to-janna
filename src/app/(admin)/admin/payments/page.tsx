import { updatePaymentStatus } from "@/app/(admin)/admin/payments/actions";
import { PaymentStatusForm } from "@/components/admin/payment-status-form";
import { SimplePage } from "@/components/layout/simple-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function ManagePaymentsPage() {
  const payments = await db.payment.findMany({
    include: {
      user: {
        select: { name: true, email: true },
      },
      course: {
        select: { title: true, slug: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const totals = {
    pending: payments.filter((payment) => payment.status === "PENDING").length,
    paid: payments.filter((payment) => payment.status === "PAID").length,
    failed: payments.filter((payment) => payment.status === "FAILED").length,
    refunded: payments.filter((payment) => payment.status === "REFUNDED").length,
  };

  return (
    <SimplePage
      title="Manage Payments"
      description="Track, verify, validate, refund, and audit course payments, donations, and orders."
    >
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          ["Pending", totals.pending],
          ["Paid", totals.paid],
          ["Failed", totals.failed],
          ["Refunded", totals.refunded],
        ].map(([label, value]) => (
          <Card key={label}>
            <CardHeader>
              <CardTitle>{label}</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-3xl font-semibold text-foreground">{value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {payments.length > 0 ? (
        <div className="grid gap-4">
          {payments.map((payment) => {
            const action = updatePaymentStatus.bind(null, payment.id);

            return (
              <Card key={payment.id}>
                <CardHeader>
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <CardTitle>
                        INR {payment.amountInr} · {payment.purpose}
                      </CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {payment.user?.name ?? payment.user?.email ?? "Guest"} ·{" "}
                        {payment.course?.title ?? "No course"}
                      </p>
                    </div>
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {payment.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-5 grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
                    <p>Razorpay order: {payment.razorpayOrderId ?? "Not stored"}</p>
                    <p>Razorpay payment: {payment.razorpayPaymentId ?? "Not stored"}</p>
                    <p>Method: {payment.method ?? "Not stored"}</p>
                    <p>
                      Verified:{" "}
                      {payment.verifiedAt
                        ? payment.verifiedAt.toLocaleString("en-IN")
                        : "Not verified"}
                    </p>
                  </div>

                  <PaymentStatusForm
                    action={action}
                    defaultStatus={payment.status}
                    defaultValidationNotes={payment.validationNotes}
                  />
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No payments yet</CardTitle>
          </CardHeader>
          <CardContent>
            Payments will appear here after checkout creates Razorpay orders or
            manual records are added.
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
