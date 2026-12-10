"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import { AccountDownloadItem } from "./myAccountData";

interface AccountDownloadsTabProps {
  downloads: AccountDownloadItem[];
}

export default function AccountDownloadsTab({
  downloads,
}: AccountDownloadsTabProps) {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {downloadedId && (
        <div className="border-l-4 border-emerald-600 bg-[#f5f5f5] px-4 py-2.5 text-[13px] text-black">
          Download started:{" "}
          <strong>
            {downloads.find((d) => d.id === downloadedId)?.fileName}
          </strong>
        </div>
      )}

      <div className="overflow-x-auto border border-[#ebebeb]">
        <table className="w-full min-w-[540px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#ebebeb] bg-[#f5f5f5] text-[12px] font-semibold uppercase tracking-wide text-black">
              <th className="px-4 py-3.5">Product</th>
              <th className="px-4 py-3.5">Downloads remaining</th>
              <th className="px-4 py-3.5">Expires</th>
              <th className="px-4 py-3.5 text-right">Download</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebebeb]">
            {downloads.map((item) => (
              <tr key={item.id} className="hover:bg-[#fafafa]">
                <td className="px-4 py-3.5 font-medium text-black">
                  {item.product}
                </td>
                <td className="px-4 py-3.5 text-[#636363]">{item.remaining}</td>
                <td className="px-4 py-3.5 text-[#636363]">{item.expires}</td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setDownloadedId(item.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 bg-[#f03333] px-3.5 py-1.5 text-[11.5px] font-bold uppercase text-white transition-colors hover:bg-black"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
