/* Dark and light, side by side. Any screenshot with data-light="<light image>" becomes a compare: dark on the left of a
   divider, light on the right. Drag the divider (or use the arrow keys on it), or press Dark, Both or Light.
   Without JavaScript the dark screenshot shows on its own. */
(() => {
  const STOPS = [["Dark", 100], ["Both", 50], ["Light", 0]];
  document.querySelectorAll("img[data-light]").forEach((dark, n) => {
    const wrap = document.createElement("div");
    wrap.className = "tswap";
    dark.replaceWith(wrap);
    wrap.append(dark);

    const light = dark.cloneNode(false);
    light.removeAttribute("data-light");
    light.src = dark.dataset.light;
    light.alt = "";
    light.loading = "lazy";
    light.className = "tswap-light";
    light.setAttribute("aria-hidden", "true");

    const bar = document.createElement("span");
    bar.className = "tswap-bar";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = '<span class="tswap-tag tswap-tag-dark">Dark</span><span class="tswap-knob"></span><span class="tswap-tag tswap-tag-light">Light</span>';

    const range = document.createElement("input");
    Object.assign(range, { type: "range", min: 0, max: 100, step: 1, value: 50, className: "tswap-range" });
    range.setAttribute("aria-label", "Compare the dark and light themes: the divider's place, in percent from the left");
    wrap.append(light, bar, range);

    const group = document.createElement("div");
    group.className = "tswap-btns";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", `Theme for screenshot ${n + 1}`);
    group.innerHTML = STOPS.map(([label, at]) => `<button type="button" data-at="${at}">${label}</button>`).join("");
    const frame = wrap.parentElement.matches(".rq-frame, .window") ? wrap.parentElement : wrap;   // the buttons go below a screenshot's frame
    frame.after(group);

    const set = (at, animate) => {
      wrap.classList.toggle("tswap-anim", !!animate);
      wrap.style.setProperty("--split", `${at}%`);
      range.value = at;
      range.setAttribute("aria-valuetext", at >= 100 ? "Dark only" : at <= 0 ? "Light only" : `Dark on the left ${at}%, light on the right`);
      group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.at) === Number(at))));
    };
    range.addEventListener("input", () => set(Number(range.value), false));
    group.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-at]");
      if (b) set(Number(b.dataset.at), true);
    });
    set(50, false);
  });
})();
