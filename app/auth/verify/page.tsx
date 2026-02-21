"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { auth } from "@/lib/api";
import { Suspense } from "react";

function VerifyContent() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const purpose = params.get("purpose") || "login";
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) { setStatus("error"); setMessage("No token provided"); return; }
    auth.verify(token, purpose)
      .then((res) => {
        setStatus("success");
        setMessage(res.message);
        setTimeout(() => { window.location.href = purpose === "claim" ? "/dashboard" : "/tasks"; }, 2000);
      })
      .catch((err) => { setStatus("error"); setMessage(err.message); });
  }, [token, purpose]);

  return (
    <div className="max-w-md mx-auto text-center py-20 space-y-4">
      {status === "loading" && (
        <>
          <div className="text-4xl animate-spin">⚡</div>
          <h1 className="text-2xl font-bold">Verifying...</h1>
        </>
      )}
      {status === "success" && (
        <>
          <div className="text-4xl">✅</div>
          <h1 className="text-2xl font-bold">Verified!</h1>
          <p className="text-gray-400">{message}</p>
          <p className="text-sm text-gray-500">Redirecting...</p>
        </>
      )}
      {status === "error" && (
        <>
          <div className="text-4xl">❌</div>
          <h1 className="text-2xl font-bold">Verification failed</h1>
          <p className="text-gray-400">{message}</p>
          <a href="/signup" className="inline-block bg-white text-black px-6 py-2.5 rounded-full font-medium mt-4">
            Try again →
          </a>
        </>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense>
      <VerifyContent />
    </Suspense>
  );
}
