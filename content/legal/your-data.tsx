import { stores } from "@/content/site";

// Ported verbatim from the static your-data.html (October 2026).
export function YourDataBody() {
  return (
    <>
      <div className="page-header">
      <p className="eyebrow">Your data</p>
      <h1>Keep a copy of your data</h1>
      <p className="lede">Your range records stay in ZeroPoint. Cloud copies of photos and videos are removed 12 months after Pro ends. Saving them is free.</p>
      <a className="open-app" href="zeropoint://your-data">Open ZeroPoint</a>
      </div>
      <div className="prose">
      <h2>Two free steps in the app</h2>
      <ol className="steps">
      <li>Open <strong>Settings → Your data → Restore from cloud backup</strong>. This brings your photos and videos back onto your phone.</li>
      <li>Then tap <strong>Export my data</strong> to save everything, media included, wherever you keep files.</li>
      </ol>
      <p>Prefer to keep them in the cloud? Resubscribe to ZeroPoint Pro in the app and nothing is removed.</p>
      <h2>Don't have the app on this phone?</h2>
      <p>Install ZeroPoint and sign in with the same account, then follow the steps above.</p>
      <p><a href={stores.appStore} target="_blank" rel="noopener noreferrer">Get ZeroPoint on the App Store</a> or <a href={stores.playStore} target="_blank" rel="noopener noreferrer">on Google Play</a></p>
      <h2>What the export has</h2>
      <p>One .zip: a spreadsheet (CSV) for each part of your log, a JSON copy of everything, and the photos and videos on your phone. Export is free on every plan, on iPhone and Android.</p>
      <h2>What backs up</h2>
      <p>On iPhone, your log and up to 1 GB of photos back up free when you're signed in. Videos need Pro. On Android, backup is part of Pro for now. You can turn it off in <strong>Settings → Your data</strong>.</p>
      <h2>Who can see it</h2>
      <p>You. We don't sell your data, serial numbers never leave your phone, and the app doesn't use your location. Friends and crews see only what you share. The full list is in the <a href="/privacy">privacy policy</a>.</p>
      <p>Need a hand? Email <a href="mailto:support@zeropointlog.com">support@zeropointlog.com</a>.</p>
      </div>
    </>
  );
}
