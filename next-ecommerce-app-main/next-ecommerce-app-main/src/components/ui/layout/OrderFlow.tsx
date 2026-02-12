"use client";
import React from "react";
import {
    FaCheckCircle,
    FaClipboardCheck,
    FaClock,
    FaShippingFast,
    FaTimesCircle,
} from "react-icons/fa";
import { useTranslations } from "next-intl";

interface OrderFlowProps {
    currentStep: number;
    isCancelled?: boolean;
}

export default function OrderFlow({
    currentStep,
    isCancelled = false,
}: OrderFlowProps) {
    const t = useTranslations("orderFlow");

    const steps = [
        { label: t("waitingPayment"), icon: <FaClock /> },
        { label: t("verifyingPayment"), icon: <FaClipboardCheck /> },
        { label: t("preparingOrder"), icon: <FaShippingFast /> },
        {
            label: isCancelled ? t("cancelled") : t("completed"),
            icon: isCancelled ? <FaTimesCircle /> : <FaCheckCircle />,
        },
    ];

    return (
        <div className="flex w-full max-w-4xl mx-auto px-2 sm:px-6 py-6 sm:py-8 overflow-x-auto gap-2 sm:gap-0">
            {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                const isCurrent = index === currentStep;
                const isPassed = index < currentStep;

                let circleStyle = "bg-gray-100 border-gray-300 text-gray-500";
                let textStyle = "text-gray-400";

                if (isCancelled && isLast) {
                    circleStyle = "bg-red-100 border-red-600 text-red-600";
                    textStyle = "text-red-600";
                } else if (!isCancelled) {
                    if (isPassed) {
                        circleStyle = "bg-emerald-200 border-emerald-400 text-emerald-800";
                        textStyle = "text-black";
                    } else if (isCurrent) {
                        circleStyle = "bg-emerald-500 border-emerald-500 text-white";
                        textStyle = "text-black";
                    }
                }

                const lineStyle =
                    index < steps.length - 1
                        ? isCancelled
                            ? "border-gray-300"
                            : isPassed
                                ? "border-emerald-400"
                                : "border-gray-300"
                        : "";

                return (
                    <React.Fragment key={index}>
                        <div className="flex flex-col items-center min-w-[72px]">
                            <div
                                className={`flex items-center justify-center rounded-full border-2 transition-all duration-300
                                    w-8 h-8 sm:w-10 sm:h-10
                                    text-base sm:text-lg
                                    ${circleStyle}`}
                            >
                                {step.icon}
                            </div>
                            <p
                                className={`mt-2 text-xs sm:text-sm font-medium transition-all duration-300 ${textStyle} text-center`}
                            >
                                {step.label}
                            </p>
                        </div>
                        {/* Connector Line */}
                        {index < steps.length - 1 && (
                            <div className="flex items-center">
                                <div
                                    className={`h-1 w-8 sm:w-16 bg-transparent border-t-2 border-dashed ${lineStyle}`}
                                ></div>
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}
