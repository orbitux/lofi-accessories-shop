'use client'
import CheckoutHeader from "@/components/checkout/CheckoutHeader";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethod from "@/components/checkout/PaymentMethod";
import ShippingForm from "@/components/checkout/ShippingForm";
import { useState } from "react";

export default function CheckoutPage() {
    const [shippingData, setShippingData] = useState(null)
    const [paymentMethod, setPaymentMethod] = useState('online')
    console.log('Selected payment method:', paymentMethod)
    return (
        <main className="min-h-screen bg-[#fcfafb] pb-16">
            <div className="container mx-auto px-4">
                <CheckoutHeader />
                <div className="mt-10">
                    <ShippingForm onShippingChange={setShippingData} />
                </div>
                <div className="mt-14">
                    <OrderSummary paymentMethod={paymentMethod} onPaymentMethodChange={setPaymentMethod} shippingData={shippingData} />
                </div>
            </div>
        </main>
    )
}