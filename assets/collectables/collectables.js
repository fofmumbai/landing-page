/* FOF Mumbai · Collectables
   1. The 3D card: click / Enter / Space flips it, the pointer tilts it.
   2. The annotated illustration: pins and the numbered list highlight each other. */

(function () {
	var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	/* ---------- 1. Flippable card ---------- */
	document.querySelectorAll("[data-card]").forEach(function (card) {
		var toggles = document.querySelectorAll('[data-flip="' + card.id + '"]');

		function setFlipped(flipped) {
			card.classList.toggle("is-flipped", flipped);
			card.setAttribute("aria-pressed", String(flipped));
			toggles.forEach(function (t) {
				t.setAttribute("aria-pressed", String(flipped));
			});
			if (window.clarity) window.clarity("event", flipped ? "card_flip_back" : "card_flip_front");
		}

		function flip() {
			setFlipped(!card.classList.contains("is-flipped"));
		}

		card.addEventListener("click", flip);
		toggles.forEach(function (t) {
			t.addEventListener("click", flip);
		});

		if (reduceMotion) return;

		// Tilt toward the pointer (mouse and pen only; touch would fight scrolling).
		card.addEventListener("pointermove", function (e) {
			if (e.pointerType === "touch") return;
			var r = card.getBoundingClientRect();
			var x = (e.clientX - r.left) / r.width;
			var y = (e.clientY - r.top) / r.height;
			card.classList.add("is-tilting");
			card.style.setProperty("--ry", ((x - 0.5) * 22).toFixed(2) + "deg");
			card.style.setProperty("--rx", ((0.5 - y) * 18).toFixed(2) + "deg");
			card.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
			card.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
		});

		card.addEventListener("pointerleave", function () {
			card.classList.remove("is-tilting");
			card.style.setProperty("--ry", "0deg");
			card.style.setProperty("--rx", "0deg");
		});
	});

	/* ---------- 2. Annotated illustration ---------- */
	var pins = document.querySelectorAll(".pin[data-part]");
	var parts = document.querySelectorAll(".part[data-part]");
	if (!pins.length) return;

	function highlight(id) {
		pins.forEach(function (p) {
			p.classList.toggle("is-active", p.dataset.part === id);
		});
		parts.forEach(function (p) {
			p.classList.toggle("is-active", p.dataset.part === id);
		});
	}

	function clear() {
		highlight(null);
	}

	pins.forEach(function (pin) {
		pin.addEventListener("mouseenter", function () { highlight(pin.dataset.part); });
		pin.addEventListener("focus", function () { highlight(pin.dataset.part); });
		pin.addEventListener("mouseleave", clear);
		pin.addEventListener("blur", clear);
		// On a phone the list sits below the drawing: bring the matching entry into view.
		pin.addEventListener("click", function () {
			highlight(pin.dataset.part);
			var target = document.getElementById("part-" + pin.dataset.part);
			if (target && window.matchMedia("(max-width: 960px)").matches) {
				target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
			}
		});
	});

	parts.forEach(function (part) {
		part.addEventListener("mouseenter", function () { highlight(part.dataset.part); });
		part.addEventListener("mouseleave", clear);
	});
})();
