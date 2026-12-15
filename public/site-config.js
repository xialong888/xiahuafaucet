// Runtime site configuration — editable without rebuilding the bundle.
// Fill in the IDs created in Google Analytics / Tag Manager, then redeploy this
// one file. Empty strings mean "not configured yet" and analytics stays off.
window.__SITE_CONFIG__ = {
  // GA4 Measurement ID — loaded directly through gtag.js
  gaId: "G-L0DW0WTZCD",
  // Optional GTM container ID. When set it takes precedence over gaId and the
  // container must contain its own GA4 tag, otherwise nothing reaches GA4.
  gtmId: "",

  // ---- RFQ / enquiry form endpoint -------------------------------------
  // Where the "Request a quotation" forms POST to. Leave the endpoint empty
  // to keep the mailto-only behaviour (message opens in the visitor's mail
  // app). Set it and enquiries are stored by the form service instead.
  //
  // Web3Forms : rfqEndpoint "https://api.web3forms.com/submit"
  //             rfqAccessKey  the key emailed to you by web3forms.com
  // Formspree : rfqEndpoint "https://formspree.io/f/xxxxxxxx"
  //             rfqAccessKey  "" (not used)
  rfqEndpoint: "",
  rfqAccessKey: "",
  // "web3forms" | "formspree" | "" (auto-detected from the endpoint host)
  rfqProvider: "",

  // ---- mailto fallback recipient ---------------------------------------
  // Used when no endpoint is configured above, or when a submission fails and
  // the buyer picks "Send by email instead". Must be a mailbox that can
  // actually receive mail: the sales@ address has no MX record yet, so the
  // fallback points at the monitored QQ mailbox. Switch this to
  // "sales@xiahuafaucet.com" once the domain mailbox is live.
  rfqFallbackEmail: "375039134@qq.com",
};
