window.FFOS = window.FFOS || {};

FFOS.publisher = {
  version: "1.0.0",

  printContainer(options = {}) {
    const {
      source,
      title = document.title,
      bodyClass = "",
      beforePrint,
      afterPrint
    } = options;

    const sourceEl = typeof source === "string"
      ? document.querySelector(source)
      : source;

    if (!sourceEl) {
      throw new Error("FFOS Publisher could not find the publication container.");
    }

    if (typeof beforePrint === "function") beforePrint();

    const cloned = sourceEl.cloneNode(true);
    cloned.removeAttribute("id");
    cloned.classList.add("ffos-publication-clone");

    const host = document.createElement("div");
    host.id = "ffosPublicationHost";
    host.className = "ffos-publication-host";
    host.appendChild(cloned);

    document.body.appendChild(host);
    document.body.classList.add("ffos-publishing");
    if (bodyClass) document.body.classList.add(bodyClass);

    const cleanup = () => {
      document.body.classList.remove("ffos-publishing");
      if (bodyClass) document.body.classList.remove(bodyClass);
      host.remove();
      window.removeEventListener("afterprint", cleanup);
      if (typeof afterPrint === "function") afterPrint();
    };

    window.addEventListener("afterprint", cleanup, { once: true });

    document.title = title;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });

    // Browsers that do not fire afterprint reliably.
    setTimeout(() => {
      if (document.body.classList.contains("ffos-publishing")) cleanup();
    }, 3000);
  }
};
