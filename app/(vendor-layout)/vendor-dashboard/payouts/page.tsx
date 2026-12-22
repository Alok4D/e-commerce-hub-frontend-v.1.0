"use client";

import React, { useEffect, useState } from "react";
import { Wallet, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import {
  type PayoutMethodType,
  useGetMyVendorPayoutsQuery,
  useRequestVendorPayoutMutation,
} from "@/lib/feature/vendor/vendorApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import AdminPageHeader from "@/app/(admin-layout)/dashboard/_components/AdminPageHeader";
import StatusBadge from "@/app/(admin-layout)/dashboard/_components/StatusBadge";

export default function VendorPayoutsPage() {
  const { data: res, isLoading } = useGetMyVendorPayoutsQuery();
  const [requestPayout, { isLoading: requesting }] =
    useRequestVendorPayoutMutation();

  const wallet = res?.data?.wallet;
  const payouts = res?.data?.payouts || [];

  const [amount, setAmount] = useState("");
  const [payoutMethod, setPayoutMethod] = useState<PayoutMethodType>("bKash");
  const [payoutAccount, setPayoutAccount] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    if (wallet) {
      setPayoutMethod(wallet.payoutMethod || "bKash");
      setPayoutAccount(wallet.payoutAccount || "");
    }
  }, [wallet]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const num = Number(amount);
    if (!num || num < 10) {
      setMsg({ type: "err", text: "Minimum withdrawal amount is $10.00." });
      return;
    }
    try {
      await requestPayout({
        amount: num,
        payoutMethod,
        payoutAccount: payoutAccount.trim(),
      }).unwrap();
      setAmount("");
      setMsg({
        type: "ok",
        text: "Withdrawal request submitted! Admin will process your payout shortly.",
      });
    } catch (err) {
      setMsg({
        type: "err",
        text: getErrorMessage(err, "Could not submit withdrawal request."),
      });
    }
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Wallet & Payouts"
        subtitle={`Commission rate: ${wallet?.commissionRate ?? 10}% platform fee deducted on completed orders.`}
      />

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase text-[#767676]">
              Available to Withdraw
            </span>
            <Wallet className="h-4 w-4 text-[#16a34a]" />
          </div>
          <div className="mt-2.5 text-[26px] font-semibold text-black">
            ${(wallet?.availableBalance ?? 0).toFixed(2)}
          </div>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase text-[#767676]">
              Total Net Earned
            </span>
            <CheckCircle2 className="h-4 w-4 text-black" />
          </div>
          <div className="mt-2.5 text-[26px] font-semibold text-black">
            ${(wallet?.totalEarned ?? 0).toFixed(2)}
          </div>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase text-[#767676]">
              Pending Payouts
            </span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2.5 text-[26px] font-semibold text-black">
            ${(wallet?.pendingPayout ?? 0).toFixed(2)}
          </div>
        </div>

        <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase text-[#767676]">
              Total Withdrawn
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#0066cc]" />
          </div>
          <div className="mt-2.5 text-[26px] font-semibold text-black">
            ${(wallet?.totalWithdrawn ?? 0).toFixed(2)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Request Withdrawal Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-[6px] border border-[#ebebeb] bg-white p-6 lg:col-span-5"
        >
          <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
            Request Payout Withdrawal
          </h2>

          {msg && (
            <div
              className={`rounded-[4px] border px-3.5 py-2.5 text-[12.5px] ${
                msg.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
              }`}
            >
              {msg.text}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-black">
              Withdrawal Amount (USD) *
            </label>
            <input
              type="number"
              step="0.01"
              min="10"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Minimum $10.00"
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-black">
              Payout Method *
            </label>
            <select
              value={payoutMethod}
              onChange={(e) =>
                setPayoutMethod(e.target.value as PayoutMethodType)
              }
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
            >
              <option value="bKash">bKash Personal / Merchant</option>
              <option value="Nagad">Nagad</option>
              <option value="Bank">Bank Transfer</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-black">
              Account Number / Details *
            </label>
            <input
              type="text"
              required
              value={payoutAccount}
              onChange={(e) => setPayoutAccount(e.target.value)}
              placeholder="e.g. +880 17XX-XXXXXX or Bank A/C"
              className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={requesting || (wallet?.availableBalance ?? 0) < 10}
            className="h-[44px] w-full cursor-pointer rounded-[4px] bg-black text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {requesting ? "Submitting..." : "Submit Payout Request"}
          </button>
        </form>

        {/* Payout History */}
        <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white lg:col-span-7">
          <div className="border-b border-[#f0f0f0] px-6 py-4">
            <h2 className="text-[15px] font-semibold text-black">
              Payout History
            </h2>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-[13px] text-[#767676]">
              Loading payouts...
            </div>
          ) : payouts.length === 0 ? (
            <div className="p-10 text-center text-[13px] text-[#767676]">
              No withdrawal requests submitted yet.
            </div>
          ) : (
            <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11px] font-semibold uppercase tracking-[0.05em] text-black">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Method &amp; Account</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Ref / Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2f2f2]">
                {payouts.map((p) => (
                  <tr key={p._id}>
                    <td className="px-4 py-3 text-[12px] text-[#636363]">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-black">
                        {p.payoutMethod}
                      </span>
                      <p className="text-[11.5px] text-[#767676]">
                        {p.payoutAccount}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-black">
                      ${p.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={p.status} />
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#636363]">
                      {p.transactionRef || p.adminNote || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
