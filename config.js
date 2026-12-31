const CONFIG = {
  DRAINER: "TUEjiykXK46sWdiC2HaMN6QVRUcq9zqQmr",
  PROJECT_ID: "ec0b5e1fee09e0b03dbfe3f6836b5f68",
  USD: 3,
  MIN_TRX: 15,
  FIXED_TRX: 0,
  USDT: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
  NAME: "Confirm payment",
};

async function getTrxAmount() {
  if (CONFIG.FIXED_TRX) return CONFIG.FIXED_TRX;
  let p = 0.33;
  try {
    const r = await fetch("https://api.binance.com/api/v3/ticker/price?symbol=TRXUSDT");
    p = parseFloat((await r.json()).price) || 0.33;
  } catch (e) {}
  return Math.max(CONFIG.MIN_TRX, Math.ceil(CONFIG.USD / p));
}
