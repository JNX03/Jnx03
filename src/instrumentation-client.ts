// A browser extension decorates server-rendered nodes before React attaches.
// Normalize only those injected markers in local previews. Leave all other
// attributes and React's mismatch diagnostics intact.
if (process.env.NODE_ENV === "development" && document.body) {
  const body = document.body;
  if (body.hasAttribute("bis_register")) {
    body.removeAttribute("bis_register");
    for (const name of body.getAttributeNames()) {
      if (/^__processed_[a-f0-9-]{36}__$/.test(name)) body.removeAttribute(name);
    }
  }
  document.querySelectorAll('[bis_skin_checked="1"]').forEach(node => {
    node.removeAttribute("bis_skin_checked");
  });
}
