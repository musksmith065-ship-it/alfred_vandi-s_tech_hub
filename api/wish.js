// Vercel function: gives each shared wish its own preview in WhatsApp/Facebook, then opens the Wishes section.
const URL_ = "https://efhehxvsclhcseqeeqnv.supabase.co";
const KEY = "sb_publishable_LT57KRV1_2V3ZVOEv70ijQ_Q9giAfQL"; // publishable key, already public in index.html

const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

module.exports = async (req, res) => {
  const id = String((req.query && req.query.id) || "");
  const valid = /^[a-z0-9]{12}$/.test(id);
  const host = String(req.headers.host || "").replace(/[^a-z0-9.:-]/gi, "");
  const target = "/" + (valid ? "#/wishes?id=" + id : "#/wishes");
  let wish = null;
  if (valid) {
    try {
      const r = await fetch(URL_ + "/rest/v1/rpc/get_wish", {
        method: "POST",
        headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_id: id }),
        signal: AbortSignal.timeout(6000)
      });
      const d = await r.json();
      wish = Array.isArray(d) ? d[0] : null;
    } catch (e) { console.error(e.message); }
  }
  const title = wish ? (wish.from_name ? wish.from_name + " sent you a wish" : "You have received a wish") : "Send a wish | Alfred Vandi's Tech Hub";
  const text = wish ? String(wish.message).slice(0, 160) : "Make a wish card or video and send it to someone you love.";
  const image = wish ? URL_ + "/storage/v1/object/public/wishes/" + wish.image_path.split("/").map(encodeURIComponent).join("/") : "https://" + host + "/og-cover.jpg";

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex"); // private wishes stay out of Google
  res.status(200).send(
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    "<title>" + esc(title) + "</title>" +
    '<meta property="og:type" content="website"><meta property="og:title" content="' + esc(title) + '">' +
    '<meta property="og:description" content="' + esc(text) + '"><meta property="og:image" content="' + esc(image) + '">' +
    '<meta name="twitter:card" content="summary_large_image">' +
    '<script>location.replace(' + JSON.stringify(target) + ")</script></head>" +
    '<body><p><a href="' + esc(target) + '">Open your wish</a></p></body></html>'
  );
};
