import CheckoutHeader from "@/components/checkout/CheckoutHeader";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethod from "@/components/checkout/PaymentMethod";
import ShippingForm from "@/components/checkout/ShippingForm";

export default function checkoutPage() {
    return (
        <main className="min-h-screen bg-[#fcfafb] pb-16">
            <div className="container mx-auto px-4">
                <CheckoutHeader />
                <div className="mt-10">
                    <ShippingForm />
                </div>
                <div className="mt-14">
                    <OrderSummary />
                </div>
            </div>
        </main>
    )
}