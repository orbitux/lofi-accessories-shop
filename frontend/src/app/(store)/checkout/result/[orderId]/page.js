import { CheckCheck } from "lucide-react"
import Link from "next/link"
import OrderResultClient from "./OrderResultClient"

export default async function OrderResultPage({ params }) {
    const { orderId } = await params
    return (
        <OrderResultClient orderId={orderId} />
    )
}