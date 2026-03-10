"use client";

import { usePrivy } from "@privy-io/react-auth";

const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";

export default function Home() {
  const { login, authenticated, ready } = usePrivy();

  const handleClick = () => {
    if (!ready) return;
    if (!authenticated) {
      try {
        login();
      } catch (e) {
        console.error("[Privy] login() failed:", e);
      }
      return;
    }
  };

  return (
    <div className="page">
      {!privyAppId && (
        <div className="privy-debug" role="alert">
          Privy App ID missing — set NEXT_PUBLIC_PRIVY_APP_ID in Vercel and redeploy.
        </div>
      )}
      <div className="bg" aria-hidden="true" />
      <main className="content">
        {authenticated ? (
          <div className="card card--success">
            <p className="success-icon" aria-hidden="true">✨</p>
            <h2 className="success-title">Congratulations!</h2>
            <p className="success-message">
              You&apos;ve been added to the Comment Protocol whitelist.
            </p>
          </div>
        ) : (
          <>
            <div className="card card--header">
              <h1 className="title">
                Comment Protocol: A Universal Comment Layer for the Universe
              </h1>
            </div>

            <div className="card card--info">
              <h2 className="info-heading">
                <span className="info-icon" aria-hidden="true">
                  💡
                </span>
                How it Works:
              </h2>
              <p className="info-text">
                Comment protocol is a place where users can make $2 to $200 dollars
                a day providing commentary to those who seek it.
              </p>
              <button
                type="button"
                className="cta"
                onClick={handleClick}
                disabled={!ready}
                aria-label="Add me to the airdrop"
              >
                {ready ? "Add Me to the Airdrop" : "Loading…"}
              </button>
              {ready && !privyAppId && (
                <p className="info-text" style={{ marginTop: "0.5rem", color: "#b91c1c" }}>
                  Sign up won&apos;t work until NEXT_PUBLIC_PRIVY_APP_ID is set and the site is in Privy&apos;s allowed origins.
                </p>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
