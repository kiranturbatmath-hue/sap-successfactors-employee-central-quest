import { useRef, useState } from "react";
import { Check, Copy, Download, Share2 } from "lucide-react";
import { Modal } from "./ui";
import qr from "./assets/ec-quest-qr.png";

// Use the canonical public URL even from an offline copy or a private preview.
const publicUrl = "https://ec-quest.kiran-turbatmath.chatgpt.site/";
export function Share() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="shareButton"
        aria-label="Share EC Quest"
        aria-haspopup="dialog"
        title="Share EC Quest"
        onClick={() => setOpen(true)}
      >
        <Share2 size={18} />
        <span>Share</span>
      </button>
      {open && (
        <Modal title="Share EC Quest" close={() => setOpen(false)}>
          <ShareOptions />
        </Modal>
      )}
    </>
  );
}

function ShareOptions() {
  const link = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const shareData = { title: "EC Quest", url: publicUrl };
  async function copy() {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setStatus("Link copied");
    } catch {
      link.current?.focus();
      link.current?.select();
      setStatus("Copy the selected link using your device’s copy command.");
    }
  }
  async function nativeShare() {
    try {
      await navigator.share(shareData);
      setStatus("");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus(
        "Sharing is unavailable on this device. Copy the link instead.",
      );
    }
  }
  const canShare =
    typeof navigator.share === "function" &&
    (!navigator.canShare || navigator.canShare(shareData));
  return (
    <div className="shareOptions">
      <p>Scan to play on another device. No sign-in required.</p>
      <img
        className="shareQR"
        src={qr}
        alt="QR code for the public EC Quest game"
        width="225"
        height="225"
      />
      <a className="textbtn" href={qr} download="EC-Quest-QR.png">
        <Download size={17} />
        Download QR code
      </a>
      <input
        ref={link}
        aria-label="Public game link"
        readOnly
        value={publicUrl}
        onFocus={(e) => e.target.select()}
        onClick={(e) => e.currentTarget.select()}
      />
      <div className="shareActions">
        <button className="primary" onClick={copy}>
          {status === "Link copied" ? <Check size={18} /> : <Copy size={18} />}
          Copy link
        </button>
        {canShare && (
          <button className="secondary" onClick={nativeShare}>
            <Share2 size={18} />
            Share via…
          </button>
        )}
      </div>
      <small role="status">
        {status || "Your progress stays in this browser."}
      </small>
    </div>
  );
}
