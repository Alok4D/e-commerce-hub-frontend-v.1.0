"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useGoogleLoginMutation } from "@/lib/feature/auth/authApi";
import { setUser } from "@/lib/feature/auth/authSlice";
import { useAppDispatch } from "@/lib/hooks/redux";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { getPostLoginRedirect } from "@/lib/utils/getPostLoginRedirect";

interface GoogleAuthButtonProps {
  onError?: (message: string) => void;
}

export default function GoogleAuthButton({ onError }: GoogleAuthButtonProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [googleLogin, { isLoading }] = useGoogleLoginMutation();
  const [popupPending, setPopupPending] = useState(false);

  const handleGoogleSignIn = async () => {
    setPopupPending(true);
    onError?.("");

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      if (!idToken) {
        onError?.("Failed to retrieve Google authentication token.");
        return;
      }

      const res = await googleLogin({ idToken }).unwrap();
      if (res.success && res.data?.accessToken && res.data?.user) {
        dispatch(
          setUser({
            user: res.data.user,
            token: res.data.accessToken,
          })
        );
        router.push(getPostLoginRedirect(res.data.user.role));
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (
        code === "auth/popup-closed-by-user" ||
        code === "auth/cancelled-popup-request"
      ) {
        return;
      }
      if (code === "auth/popup-blocked") {
        onError?.(
          "Popup was blocked by your browser. Please allow popups and try again."
        );
        return;
      }
      if (code === "auth/unauthorized-domain") {
        onError?.(
          "This domain is not authorized in Firebase Auth settings. Add this domain under Firebase Authentication -> Settings -> Authorized domains."
        );
        return;
      }
      onError?.(
        getErrorMessage(err, "Google sign-in failed. Please try again.")
      );
    } finally {
      setPopupPending(false);
    }
  };

  const busy = popupPending || isLoading;

  return (
    <button
      type="button"
      disabled={busy}
      onClick={handleGoogleSignIn}
      className="flex h-[48px] w-full cursor-pointer items-center justify-center gap-3 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-5 text-[13.5px] font-medium text-[#333333] transition-all duration-200 hover:border-black hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      <img
        src="/images/auth/google.png"
        alt="Google"
        className="h-[18px] w-[18px] object-contain"
      />
      <span>{busy ? "Signing in with Google..." : "Continue with Google"}</span>
    </button>
  );
}
