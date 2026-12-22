"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Ban,
  CheckCircle2,
  ExternalLink,
  Percent,
  Store,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import {
  useGetAllPayoutsAdminQuery,
  useGetAllVendorsAdminQuery,
  useProcessPayoutAdminMutation,
  useUpdateVendorStatusAdminMutation,
  type BackendPayoutRequest,
  type BackendVendorProfile,
  type VendorStoreStatus,
} from "@/lib/feature/vendor/vendorApi";
import AdminPageHeader from "../_components/AdminPageHeader";
import StatusBadge from "../_components/StatusBadge";

type ActiveTab = "vendors" | "payouts";

export default function AdminVendorsPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("vendors");
  const [statusFilter, setStatusFilter] = useState<"all" | VendorStoreStatus>("all");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Commission editing per vendor ID
  const [commissionDrafts, setCommissionDrafts] = useState<Record<string, string>>({});

  // Reject vendor modal state
  const [rejectTarget, setRejectTarget] = useState<BackendVendorProfile | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Process payout modal state
  const [payoutTarget, setPayoutTarget] = useState<{
    payout: BackendPayoutRequest;
    action: "paid" | "rejected";
  } | null>(null);
  const [transactionRef, setTransactionRef] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const { data: vendorsRes, isLoading: loadingVendors } = useGetAllVendorsAdminQuery();
  const { data: payoutsRes, isLoading: loadingPayouts } = useGetAllPayoutsAdminQuery();
  const [updateVendorStatus, { isLoading: updatingVendor }] = useUpdateVendorStatusAdminMutation();
  const [processPayout, { isLoading: processingPayout }] = useProcessPayoutAdminMutation();

  const vendors = vendorsRes?.data ?? [];
  const payouts = payoutsRes?.data ?? [];

  const filteredVendors = useMemo(() => {
    if (statusFilter === "all") return vendors;
    return vendors.filter((v) => v.status === statusFilter);
  }, [vendors, statusFilter]);

  const counts = useMemo(() => {
    return {
      totalVendors: vendors.length,
      pendingVendors: vendors.filter((v) => v.status === "pending").length,
      approvedVendors: vendors.filter((v) => v.status === "approved").length,
      pendingPayouts: payouts.filter((p) => p.status === "pending").length,
    };
  }, [vendors, payouts]);

  const showMessage = (type: "success" | "error", text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4500);
  };

  const handleVendorAction = async (
    id: string,
    payload: {
      status?: VendorStoreStatus;
      rejectionReason?: string;
      verifiedBadge?: boolean;
      commissionRate?: number;
    },
    successText: string
  ) => {
    try {
      await updateVendorStatus({ id, ...payload }).unwrap();
      showMessage("success", successText);
    } catch (err: unknown) {
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Failed to update vendor.";
      showMessage("error", msg);
    }
  };

  const handleConfirmRejectVendor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectTarget) return;
    await handleVendorAction(
      rejectTarget._id,
      {
        status: "rejected",
        rejectionReason: rejectReason.trim() || "Application did not meet store requirements.",
      },
      `${rejectTarget.shopName} marked as rejected.`
    );
    setRejectTarget(null);
    setRejectReason("");
  };

  const handleConfirmPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payoutTarget) return;
    try {
      await processPayout({
        id: payoutTarget.payout._id,
        status: payoutTarget.action,
        transactionRef: transactionRef.trim() || undefined,
        adminNote: adminNote.trim() || undefined,
      }).unwrap();
      showMessage(
        "success",
        payoutTarget.action === "paid"
          ? "Payout marked as paid."
          : "Payout request rejected and refunded to vendor balance."
      );
      setPayoutTarget(null);
      setTransactionRef("");
      setAdminNote("");
    } catch (err: unknown) {
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Failed to process payout request.";
      showMessage("error", msg);
    }
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Vendors & Payouts"
        subtitle="Approve marketplace sellers, adjust commission rates, verify stores & process withdrawal requests."
      />

      {feedback && (
        <div
          className={`rounded-[6px] border px-4 py-3 text-[13px] font-medium ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-[6px] border border-[#ebebeb] bg-white px-4 py-3.5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#767676]">
            Total Vendors
          </p>
          <p className="mt-1 text-[22px] font-semibold text-black">{counts.totalVendors}</p>
        </div>
        <div className="rounded-[6px] border border-[#ebebeb] bg-white px-4 py-3.5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#767676]">
            Pending Store Approvals
          </p>
          <p className="mt-1 text-[22px] font-semibold text-amber-700">
            {counts.pendingVendors}
          </p>
        </div>
        <div className="rounded-[6px] border border-[#ebebeb] bg-white px-4 py-3.5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#767676]">
            Approved Stores
          </p>
          <p className="mt-1 text-[22px] font-semibold text-emerald-700">
            {counts.approvedVendors}
          </p>
        </div>
        <div className="rounded-[6px] border border-[#ebebeb] bg-white px-4 py-3.5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#767676]">
            Pending Payouts
          </p>
          <p className="mt-1 text-[22px] font-semibold text-[#F03333]">
            {counts.pendingPayouts}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#ebebeb] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("vendors")}
          className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-[4px] px-4 text-[13px] font-semibold transition-colors ${
            activeTab === "vendors"
              ? "bg-black text-white"
              : "border border-[#e4e4e4] bg-white text-[#555555] hover:border-black hover:text-black"
          }`}
        >
          <Store className="h-4 w-4" />
          <span>Vendors ({vendors.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("payouts")}
          className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-[4px] px-4 text-[13px] font-semibold transition-colors ${
            activeTab === "payouts"
              ? "bg-black text-white"
              : "border border-[#e4e4e4] bg-white text-[#555555] hover:border-black hover:text-black"
          }`}
        >
          <Wallet className="h-4 w-4" />
          <span>Payout Requests ({payouts.length})</span>
        </button>
      </div>

      {activeTab === "vendors" ? (
        <div className="space-y-4">
          {/* Status filter */}
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "pending", "approved", "rejected", "suspended"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`cursor-pointer rounded-[4px] border px-3 py-1.5 text-[12px] font-medium capitalize transition-colors ${
                    statusFilter === st
                      ? "border-black bg-black text-white"
                      : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>

          {loadingVendors ? (
            <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
          ) : (
            <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
              <table className="w-full min-w-[960px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
                    <th className="px-4 py-3">Store & Owner</th>
                    <th className="px-4 py-3">Contact & Payout</th>
                    <th className="px-4 py-3">Products / Wallet</th>
                    <th className="px-4 py-3">Commission %</th>
                    <th className="px-4 py-3">Verified</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f2f2] text-[13px]">
                  {filteredVendors.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-12 text-center text-[13.5px] text-[#767676]"
                      >
                        No vendors found under this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredVendors.map((v) => {
                      const owner = typeof v.user === "object" ? v.user : null;
                      const draftVal =
                        commissionDrafts[v._id] !== undefined
                          ? commissionDrafts[v._id]
                          : String(v.commissionRate ?? 10);

                      return (
                        <tr key={v._id} className="hover:bg-[#fafafa]/80">
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={v.shopLogo || "/images/shop/cat-accessories.jpg"}
                                alt={v.shopName}
                                className="h-11 w-11 shrink-0 rounded-full border border-[#ebebeb] object-cover"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <p className="truncate font-semibold text-black">
                                    {v.shopName}
                                  </p>
                                  <Link
                                    href={`/store/${v.shopSlug}`}
                                    target="_blank"
                                    className="text-[#0066cc] hover:underline"
                                    title="View public storefront"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                                <p className="text-[11.5px] text-[#767676]">
                                  /{v.shopSlug} · {owner?.name || "Vendor Owner"}
                                </p>
                                {owner?.email && (
                                  <p className="text-[11px] text-[#888888]">{owner.email}</p>
                                )}
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-3.5">
                            <p className="text-[12.5px] font-medium text-black">
                              {v.businessPhone || owner?.phone || "—"}
                            </p>
                            <p className="text-[11.5px] text-[#767676]">
                              {v.payoutMethod}: {v.payoutAccount || "Not set"}
                            </p>
                          </td>

                          <td className="px-4 py-3.5">
                            <p className="font-medium text-black">
                              {v.productsCount ?? 0} products
                            </p>
                            <p className="text-[11.5px] text-[#636363]">
                              Earned: ${(v.totalEarned ?? 0).toFixed(2)} · Avail: $
                              {(v.availableBalance ?? 0).toFixed(2)}
                            </p>
                          </td>

                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-1.5">
                              <div className="relative w-20">
                                <input
                                  type="number"
                                  min={0}
                                  max={90}
                                  step={0.5}
                                  value={draftVal}
                                  onChange={(e) =>
                                    setCommissionDrafts((prev) => ({
                                      ...prev,
                                      [v._id]: e.target.value,
                                    }))
                                  }
                                  className="h-8 w-full rounded-[4px] border border-[#e4e4e4] pl-2 pr-6 text-[12.5px] text-black focus:border-black focus:outline-none"
                                />
                                <Percent className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#888888]" />
                              </div>
                              <button
                                type="button"
                                disabled={updatingVendor}
                                onClick={() => {
                                  const rate = Number(draftVal);
                                  if (Number.isNaN(rate) || rate < 0 || rate > 90) {
                                    showMessage(
                                      "error",
                                      "Commission rate must be between 0% and 90%."
                                    );
                                    return;
                                  }
                                  handleVendorAction(
                                    v._id,
                                    { commissionRate: rate },
                                    `Commission updated to ${rate}% for ${v.shopName}.`
                                  );
                                }}
                                className="h-8 cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-2.5 text-[11.5px] font-semibold text-black hover:border-black"
                              >
                                Save
                              </button>
                            </div>
                          </td>

                          <td className="px-4 py-3.5">
                            <button
                              type="button"
                              disabled={updatingVendor}
                              onClick={() =>
                                handleVendorAction(
                                  v._id,
                                  { verifiedBadge: !v.verifiedBadge },
                                  `${v.shopName} verified badge ${
                                    v.verifiedBadge ? "removed" : "enabled"
                                  }.`
                                )
                              }
                              className={`inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                                v.verifiedBadge
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : "border-[#e4e4e4] bg-white text-[#767676] hover:border-black hover:text-black"
                              }`}
                            >
                              <BadgeCheck className="h-3.5 w-3.5" />
                              <span>{v.verifiedBadge ? "Verified" : "Unverified"}</span>
                            </button>
                          </td>

                          <td className="px-4 py-3.5">
                            <StatusBadge label={v.status} />
                            {v.rejectionReason && v.status === "rejected" && (
                              <p className="mt-1 max-w-[160px] truncate text-[11px] text-[#F03333]">
                                {v.rejectionReason}
                              </p>
                            )}
                          </td>

                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {v.status !== "approved" && (
                                <button
                                  type="button"
                                  disabled={updatingVendor}
                                  onClick={() =>
                                    handleVendorAction(
                                      v._id,
                                      { status: "approved", verifiedBadge: true },
                                      `${v.shopName} approved.`
                                    )
                                  }
                                  title="Approve Store"
                                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] bg-emerald-600 px-2.5 text-[11.5px] font-semibold text-white hover:bg-emerald-700"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  <span>Approve</span>
                                </button>
                              )}
                              {v.status !== "rejected" && v.status === "pending" && (
                                <button
                                  type="button"
                                  disabled={updatingVendor}
                                  onClick={() => {
                                    setRejectTarget(v);
                                    setRejectReason(v.rejectionReason || "");
                                  }}
                                  title="Reject Application"
                                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#F03333]/40 bg-white px-2.5 text-[11.5px] font-semibold text-[#F03333] hover:bg-[#F03333] hover:text-white"
                                >
                                  <XCircle className="h-3.5 w-3.5" />
                                  <span>Reject</span>
                                </button>
                              )}
                              {v.status === "approved" && (
                                <button
                                  type="button"
                                  disabled={updatingVendor}
                                  onClick={() =>
                                    handleVendorAction(
                                      v._id,
                                      { status: "suspended" },
                                      `${v.shopName} suspended.`
                                    )
                                  }
                                  title="Suspend Store"
                                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-white px-2.5 text-[11.5px] font-semibold text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
                                >
                                  <Ban className="h-3.5 w-3.5" />
                                  <span>Suspend</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : loadingPayouts ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : (
        <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
          <table className="w-full min-w-[840px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
                <th className="px-4 py-3">Vendor Store</th>
                <th className="px-4 py-3">Method & Account</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Requested Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Tx Ref / Note</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2] text-[13px]">
              {payouts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-[13.5px] text-[#767676]"
                  >
                    No withdrawal requests submitted yet.
                  </td>
                </tr>
              ) : (
                payouts.map((p) => {
                  const vendorInfo = typeof p.vendor === "object" ? p.vendor : null;
                  const userInfo = typeof p.user === "object" ? p.user : null;
                  return (
                    <tr key={p._id} className="hover:bg-[#fafafa]/80">
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-black">
                          {vendorInfo?.shopName || "Vendor Store"}
                        </p>
                        <p className="text-[11.5px] text-[#767676]">
                          {userInfo?.email || "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-black">{p.payoutMethod}</p>
                        <p className="text-[12px] text-[#636363]">{p.payoutAccount}</p>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-black">
                        ${Number(p.amount).toFixed(2)}
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#636363]">
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge label={p.status} />
                      </td>
                      <td className="px-4 py-3.5 text-[12px] text-[#636363]">
                        {p.transactionRef && (
                          <p className="font-medium text-black">Ref: {p.transactionRef}</p>
                        )}
                        {p.adminNote && <p>{p.adminNote}</p>}
                        {!p.transactionRef && !p.adminNote && "—"}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {p.status === "pending" ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setPayoutTarget({ payout: p, action: "paid" });
                                setTransactionRef("");
                                setAdminNote("");
                              }}
                              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] bg-emerald-600 px-3 text-[11.5px] font-semibold text-white hover:bg-emerald-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Mark Paid</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setPayoutTarget({ payout: p, action: "rejected" });
                                setTransactionRef("");
                                setAdminNote("");
                              }}
                              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#F03333]/40 bg-white px-3 text-[11.5px] font-semibold text-[#F03333] hover:bg-[#F03333] hover:text-white"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              <span>Reject</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-[12px] text-[#888888]">Processed</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Reject Vendor Modal */}
      {rejectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-[8px] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#ebebeb] pb-3">
              <h3 className="text-[16px] font-semibold text-black">
                Reject {rejectTarget.shopName}
              </h3>
              <button
                type="button"
                onClick={() => setRejectTarget(null)}
                className="text-[#767676] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleConfirmRejectVendor} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-[12.5px] font-semibold text-black">
                  Rejection Reason
                </label>
                <textarea
                  rows={3}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Explain what the vendor needs to update before reapplying..."
                  className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRejectTarget(null)}
                  className="h-9 cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 text-[12.5px] font-semibold text-[#555555]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingVendor}
                  className="h-9 cursor-pointer rounded-[4px] bg-[#F03333] px-4 text-[12.5px] font-semibold text-white hover:bg-black"
                >
                  {updatingVendor ? "Saving..." : "Confirm Rejection"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Process Payout Modal */}
      {payoutTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-[8px] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#ebebeb] pb-3">
              <h3 className="text-[16px] font-semibold text-black">
                {payoutTarget.action === "paid"
                  ? "Confirm Payout Transfer"
                  : "Reject Payout Request"}
              </h3>
              <button
                type="button"
                onClick={() => setPayoutTarget(null)}
                className="text-[#767676] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleConfirmPayout} className="mt-4 space-y-4">
              <div className="rounded-[4px] border border-[#ebebeb] bg-[#fafafa] p-3 text-[12.5px]">
                <p className="font-semibold text-black">
                  Amount: ${Number(payoutTarget.payout.amount).toFixed(2)}
                </p>
                <p className="text-[#636363]">
                  {payoutTarget.payout.payoutMethod}: {payoutTarget.payout.payoutAccount}
                </p>
              </div>

              {payoutTarget.action === "paid" && (
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-semibold text-black">
                    Transaction Reference (bKash / Bank Ref)
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    placeholder="e.g. TXN-9832419"
                    className="h-10 w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-[12.5px] font-semibold text-black">
                  Admin Note {payoutTarget.action === "rejected" ? "*" : "(optional)"}
                </label>
                <textarea
                  rows={2}
                  required={payoutTarget.action === "rejected"}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder={
                    payoutTarget.action === "paid"
                      ? "Transfer completed..."
                      : "Explain why this withdrawal was rejected..."
                  }
                  className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPayoutTarget(null)}
                  className="h-9 cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 text-[12.5px] font-semibold text-[#555555]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={processingPayout}
                  className={`h-9 cursor-pointer rounded-[4px] px-4 text-[12.5px] font-semibold text-white ${
                    payoutTarget.action === "paid"
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-[#F03333] hover:bg-black"
                  }`}
                >
                  {processingPayout
                    ? "Processing..."
                    : payoutTarget.action === "paid"
                    ? "Mark as Paid"
                    : "Reject Payout"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
