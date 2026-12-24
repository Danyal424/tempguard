/*
 * TempGuard public website configuration.
 * Edit these values before publishing. NEVER put bot tokens, private keys,
 * API secrets or customer data in this file - it is served publicly.
 */
window.TEMPGUARD_CONFIG = {
  // Telegram bot link (the "buy" deep link opens the bot and starts the order flow)
  botUsername: "@TempGuardSalesBot",
  botUrl: "https://t.me/TempGuardSalesBot",
  botBuyUrl: "https://t.me/TempGuardSalesBot?start=buy",
  // Human support contact shown on the site (Telegram username)
  supportUsername: "@Daneil010101",
  supportUrl: "https://t.me/Daneil010101",
  // Installer download served from this website (build.ps1 copies TempGuard-Setup.exe here)
  downloadUrl: "downloads/TempGuard-Setup.exe",
  // Pricing (display only; the bot config holds the real payment details)
  priceUsd: 2,
  currency: "USDT",
  // Optional: shown in the payment section when non-empty (safe to publish, it is your public Pay ID)
  binancePayId: "1194886912",
  year: 2026
};
