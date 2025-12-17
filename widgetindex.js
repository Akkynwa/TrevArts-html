 document.getElementById("buyCryptoBtn").addEventListener("click", () => {
    const wertWidget = new WertWidget({
      partner_id: "YOUR_PARTNER_ID",
      origin: "https://widget.wert.io",
      currency: "ETH",
      network: "ethereum",
      address: "0xYourWalletAddressHere",
      commodity: "ETH",
      amount: 0.05,
      lang: "en"
    });

    wertWidget.open();
  });