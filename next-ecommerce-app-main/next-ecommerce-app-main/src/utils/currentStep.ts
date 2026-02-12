import { OrderStatus } from "@/enum/orderStatus";
import { PaymentStatus } from "@/enum/paymentStatus";

export const currentStep = (
    orderStatus: OrderStatus,
    paymentStatus: PaymentStatus
): { step: number; isCancelled: boolean } => {
    if (orderStatus === OrderStatus.CANCELLED) {
        return { step: 0, isCancelled: true };
    }

    if (paymentStatus === PaymentStatus.UNPAID) return { step: 0, isCancelled: false };
    if (paymentStatus === PaymentStatus.PENDING) return { step: 1, isCancelled: false };
    if (paymentStatus === PaymentStatus.CONFIRMED && orderStatus === OrderStatus.PAID)
        return { step: 2, isCancelled: false };
    if (orderStatus === OrderStatus.SHIPPED) return { step: 2, isCancelled: false };
    if (orderStatus === OrderStatus.COMPLETED) return { step: 3, isCancelled: false };

    return { step: 0, isCancelled: false };
};