"use client";

import { useState } from "react";
import { ArrowLeft, CreditCard, Lock, Shield, Loader2 } from "lucide-react";
import type { IntakeState } from "@/app/(pierce)/fight-my-ticket/page";
import { SITE_CONFIG, GUARANTEE } from "@/lib/constants";
import { track } from "@/lib/track";
import { toBase64Payload } from "@/lib/intake-image";

interface PaymentStepProps {
  state: IntakeState;
  setPaymentId: (id: string) => void;
  onBack: () => void;
  onSuccess: () => void;
}

// Convert file to base64
async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data:image/...;base64, prefix
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
}

export default function PaymentStep({
  state,
  setPaymentId,
  onBack,
  onSuccess,
}: PaymentStepProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    track("pay_click", { price: state.price, court: state.citation.courtName || "unknown" });
    setIsProcessing(true);
    setError(null);
    setStatusMessage(null);

    try {
      // Step 1: Upload citation image to Google Drive (if available).
      // Prefer the compressed copy (fits size limits, survives reloads);
      // fall back to converting the original file.
      if (state.citation.imageData || state.citation.imageFile) {
        setStatusMessage("Uploading citation...");
        try {
          const imageData = state.citation.imageData
            ? toBase64Payload(state.citation.imageData)
            : await fileToBase64(state.citation.imageFile!);
          const clientName = `${state.contact.firstName} ${state.contact.lastName}`;
          const fileName = `${clientName.replace(/\s+/g, "_")}_${state.citation.courtName?.replace(/\s+/g, "_") || "citation"}_${Date.now()}.jpg`;

          const uploadResponse = await fetch("/api/upload-citation", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              imageData,
              fileName,
              clientName,
              courtName: state.citation.courtName,
              citationNumber: state.citation.citationNumber,
            }),
          });

          if (!uploadResponse.ok) {
            console.error("Citation upload failed, continuing with payment");
            // Don't block payment if upload fails - we can get the citation later
          }
        } catch (uploadError) {
          console.error("Citation upload error:", uploadError);
          // Don't block payment if upload fails
        }
      }

      // Step 2: Create Stripe checkout session
      setStatusMessage("Creating checkout...");
      const response = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "PIERCE_DEFENSE_WEBSITE",
          price: state.price,
          citation: state.citation,
          contact: state.contact,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Payment failed. Please try again.");
      }

      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error("Unable to create checkout session. Please try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed");
      setIsProcessing(false);
      setStatusMessage(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="mb-4 font-semibold text-slate-900">Order Summary</h3>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Service</span>
            <span className="font-medium text-slate-900">
              Traffic Ticket Defense
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Court</span>
            <span className="font-medium text-slate-900">
              {state.citation.courtName || "TBD"}
            </span>
          </div>
          {state.citation.violationType && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Violation</span>
              <span className="font-medium text-slate-900">
                {state.citation.violationType}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Client</span>
            <span className="font-medium text-slate-900">
              {state.contact.firstName} {state.contact.lastName}
            </span>
          </div>

          <div className="border-t border-slate-200 pt-3">
            <div className="flex justify-between">
              <span className="text-lg font-semibold text-slate-900">Total</span>
              <span className="text-2xl font-bold text-emerald-600">
                ${state.price}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              One-time flat fee. No additional charges.
            </p>
          </div>
        </div>
      </div>

      {/* What's Included */}
      <div className="rounded-2xl bg-slate-100 p-6">
        <h3 className="mb-3 font-semibold text-slate-900">What&apos;s Included</h3>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Full case review and defense strategy
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            All court appearances on your behalf
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Negotiations with prosecutor
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            All paperwork and filings
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Email and phone support
          </li>
        </ul>
      </div>

      {/* Guarantee */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h3 className="mb-1 flex items-center gap-2 font-semibold text-emerald-900">
          <Shield className="h-5 w-5" />
          {GUARANTEE.headline}
        </h3>
        <p className="text-sm text-emerald-800">
          {GUARANTEE.short}{" "}
          <a
            href={GUARANTEE.agreementHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline"
          >
            Read the agreement
          </a>
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Payment Button */}
      <button
        onClick={handlePayment}
        disabled={isProcessing}
        className="btn-primary w-full text-lg disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isProcessing ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            {statusMessage || "Processing..."}
          </>
        ) : (
          <>
            <CreditCard className="h-5 w-5" />
            Pay ${state.price}
          </>
        )}
      </button>

      {/* Security Badges */}
      <div className="flex items-center justify-center gap-6 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <Lock className="h-4 w-4" />
          Secure Payment
        </span>
        <span className="flex items-center gap-1">
          <Shield className="h-4 w-4" />
          256-bit SSL
        </span>
      </div>

      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        disabled={isProcessing}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      {/* Contact Option */}
      <p className="text-center text-sm text-slate-500">
        Questions?{" "}
        <a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          className="font-medium text-emerald-600 hover:underline"
        >
          Call {SITE_CONFIG.phone}
        </a>
      </p>
    </div>
  );
}
