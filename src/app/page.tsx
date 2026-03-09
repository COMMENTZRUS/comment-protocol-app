"use client";

import { usePrivy } from "@privy-io/react-auth";

export default function Home() {
  const { login, authenticated, ready } = usePrivy();

  const handleClick = () => {
    if (!ready) return;
    if (!authenticated) {
      login();
      return;
    }
    // After authenticated, you can route to your app or call an API.
  };

  return (
    <div className="page">
      <div className="bg" aria-hidden="true" />
      <main className="content">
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
            aria-label="Add me to the airdrop"
          >
            Add Me to the Airdrop
          </button>
        </div>
      </main>
    </div>
  );
}
