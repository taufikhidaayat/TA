import { PaymentMethod } from "@/enum/paymentMethod";

export type CreateOrderInput = {
    paymentMethod: PaymentMethod;
    note?: string;
};