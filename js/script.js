window.CONFIG = {
        brand: "Clean Home Ve",
        phone: "+584248878736",
        whatsapp: "+584248878736",
        instagram: "https://instagram.com/cleanhome_ve",
        facebook: "",
        tiktok: "",
        youtube: "",
        mapsUrl: "https://maps.app.goo.gl/FYMaYVAMmpH2QVgd9",
        gtmId: "",
        ga4Id: "",
        siteUrl: "https://www.cleanhomeve.com/",
        email: "",
        address: "Los Teques, Estado Miranda, Venezuela",
      };
      (function (w, d, s, l, i) {
        if (!i) return;
        w[l] = w[l] || [];
        w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
        var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != "dataLayer" ? "&l=" + l : "";
        j.async = true;
        j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, "script", "dataLayer", window.CONFIG.gtmId);

const C = window.CONFIG;
      const digits = C.whatsapp.replace(/\D/g, "");
      document
        .querySelectorAll("[data-wa]")
        .forEach(
          (a) =>
            (a.href = `https://wa.me/${digits}?text=${encodeURIComponent("Hola Clean Home Ve, quisiera información sobre sus productos.")}`),
        );
      document.querySelectorAll("[data-wa-msg]").forEach((a) => {
        a.href = `https://wa.me/${digits}?text=${encodeURIComponent(a.dataset.waMsg)}`;
        a.target = "_blank";
        a.rel = "noopener";
      });
      document.getElementById("mapLink").href = C.mapsUrl;
      document.getElementById("mapFrame").src =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(C.address) +
        "&output=embed";
      document.getElementById("year").textContent = new Date().getFullYear();
      const social = [
        ["Instagram", C.instagram],
        ["Facebook", C.facebook],
        ["TikTok", C.tiktok],
        ["YouTube", C.youtube],
      ].filter((x) => x[1]);
      document.getElementById("social").innerHTML = social
        .map(
          (x) =>
            `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]} ↗</a>`,
        )
        .join("");
      document.getElementById("menu").onclick = () =>
        document.getElementById("navlinks").classList.toggle("open");
      const obs = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              obs.unobserve(e.target);
            }
          }),
        { threshold: 0.12 },
      );
      document.querySelectorAll(".reveal").forEach((e) => obs.observe(e));
