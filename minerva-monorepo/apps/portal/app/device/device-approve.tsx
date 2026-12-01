"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

interface AgencyChoice {
  id: string;
  slug: string | null;
  name: string;
}

function DeviceForm() {
  const params = useSearchParams();
  const [code, setCode] = useState(params.get("code") ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agency, setAgency] = useState<string | null>(null);
  const [orgs, setOrgs] = useState<AgencyChoice[]>([]);
  const [selectedOrg, setSelectedOrg] = useState("");

  // The desktop's org picker uses the same endpoint. A 409 means this user belongs
  // to several agencies; require an explicit choice instead of guessing one.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/agents", { cache: "no-store" });
        const json = (await res.json()) as {
          orgs?: AgencyChoice[];
          org?: { slug?: string | null };
        };
        if (cancelled) return;
        if (res.status === 409 && json.orgs) setOrgs(json.orgs);
        else if (json.org?.slug) setSelectedOrg(json.org.slug);
      } catch {
        // Signed out or offline: the approve call will surface the real error.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function approve(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/portal/device/approve", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ user_code: code, agencySlug: selectedOrg || undefined }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        agency?: { name?: string };
        error?: string;
        agencies?: AgencyChoice[];
      };
      if (!res.ok || !json.ok) {
        if (res.status === 401) {
          setError("signed_out");
        } else if (res.status === 409 && json.error === "org_selection_required" && json.agencies) {
          setOrgs(json.agencies);
          setError("choose_agency");
        } else {
          setError(json.error ?? "approval failed");
        }
        return;
      }
      setAgency(json.agency?.name ?? "your agency");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-[520px] bg-[#12123c] px-10 py-12">
        <p className="nous-display text-[40px] leading-[0.95]">
          Connect
          <br />
          Device
        </p>
        {agency ? (
          <div className="mt-8 space-y-3">
            <p className="text-[14px] text-emerald-300">
              Approved — your device is signing in as {agency}.
            </p>
            <p className="text-[13px] text-white/60">
              Return to your device; it picks up its key automatically. You can close this tab.
            </p>
            <Link href="/minerva" className="nous-btn-outline mt-2 w-full">
              Open Minerva connect
            </Link>
          </div>
        ) : (
          <form onSubmit={approve} className="mt-8">
            <p className="text-[13px] leading-relaxed text-white/65">
              Enter the code shown on your device to link it to your agency. A fresh
              per-device key is minted — never paste keys by hand.
            </p>
            <label htmlFor="device-code" className="mt-5 block text-[13px] font-medium text-white/80">
              Device code
            </label>
            <input
              id="device-code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ABCD-1234"
              autoComplete="off"
              spellCheck={false}
              className="nous-input mt-2 !text-center font-mono !text-lg tracking-[0.2em]"
            />
            {orgs.length > 1 && (
              <>
                <label htmlFor="device-agency" className="mt-5 block text-[13px] font-medium text-white/80">
                  Bill this device to
                </label>
                <select
                  id="device-agency"
                  value={selectedOrg}
                  onChange={(e) => setSelectedOrg(e.target.value)}
                  className="nous-input mt-2"
                >
                  <option value="">Choose an agency…</option>
                  {orgs.map((org) => (
                    <option key={org.id} value={org.slug ?? org.id}>
                      {org.name}{org.slug ? ` (${org.slug})` : ""}
                    </option>
                  ))}
                </select>
              </>
            )}
            <button
              type="submit"
              disabled={busy || code.trim().length < 4 || (orgs.length > 1 && !selectedOrg)}
              className="nous-btn mt-6 w-full !py-3.5"
            >
              {busy ? "Approving…" : "Approve device"}
            </button>
            {error === "signed_out" ? (
              <p className="mt-4 text-[13px] text-white/70">
                You are signed out.{" "}
                <Link href={`/login?next=${encodeURIComponent(`/device?code=${code.trim()}`)}`} className="underline">
                  Sign in
                </Link>{" "}
                or{" "}
                <Link href={`/signup?next=${encodeURIComponent(`/device?code=${code.trim()}`)}`} className="underline">
                  create an account
                </Link>
                , then approve.
              </p>
            ) : error === "choose_agency" ? (
              <p className="mt-4 text-[13px] text-rose-300">
                Choose which agency this device should bill to, then approve again.
              </p>
            ) : (
              error && <p className="mt-4 text-[13px] text-rose-300">{error}</p>
            )}
          </form>
        )}
      </div>
    </main>
  );
}

export default function DeviceApprove() {
  return (
    <Suspense>
      <DeviceForm />
    </Suspense>
  );
}
