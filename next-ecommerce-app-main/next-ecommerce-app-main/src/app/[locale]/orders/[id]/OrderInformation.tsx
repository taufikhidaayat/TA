import { Order } from "@/types/order/order";
import { User } from "@/types/user/user";
import { formatDateAndTimeForUser } from "@/utils/formatDateAndTimeForUser";
import { useTranslations } from "next-intl";

type Props = {
  order: Order;
  user: User;
};

export default function OrderInformation({ order, user }: Props) {
  const t = useTranslations("orderDetail.info");
  return (
    <div className="p-4 sm:p-6 bg-white rounded-2xl shadow-md border space-y-6">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-green-700">{t("title")}</h2>
        <hr className="mt-2 border-gray-200" />
      </div>

      <div className="text-xs sm:text-sm text-gray-700 space-y-2 font-bold">
        <div className="flex justify-between">
          <span className="font-medium">{t("orderNumber")}</span>
          <span>{order.orderId}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">{t("orderDate")}</span>
          <span>{formatDateAndTimeForUser(order.createdAt)}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">{t("lastUpdated")}</span>
          <span>{formatDateAndTimeForUser(order.updatedAt)}</span>
        </div>

        {user.name && (
          <div className="flex justify-between">
            <span className="font-medium">{t("customerName")}</span>
            <span>{user.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}