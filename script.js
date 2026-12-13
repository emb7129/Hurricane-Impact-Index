"use strict";
const hours = [6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120, 126, 132, 138, 144, 150, 156, 162, 168, 174, 180, 186, 192, 198, 204, 210, 216, 222, 228, 234, 240];
const slider = document.getElementById("lead-slider");
const image = document.getElementById("plot");
const hourLabel = document.getElementById("hour-label");
const caption = document.getElementById("plot-caption");
const error = document.getElementById("load-error");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

function updateFrame(index) {
  const position = Math.max(0, Math.min(hours.length - 1, Number(index)));
  const hour = hours[position];
  const code = `f${String(hour).padStart(3, "0")}`;
  slider.value = String(position);
  hourLabel.textContent = `Forecast hour ${code}`;
  image.src = `images/threat_${String(hour).padStart(3, "0")}.png`;
  image.alt = `Meteorological threat index map for ${code} showing peak hazard concentrations across the central Gulf Coast and lower Mississippi Valley.`;
  caption.textContent = `GFS init 2021-08-28 06Z | Forecast ${code} | Elevated multi-variable threat index along the Gulf Coast indicating potential heavy rain and strong gusts.`;
  error.hidden = true;
  prev.disabled = position === 0;
  next.disabled = position === hours.length - 1;
}
slider.max = String(hours.length - 1);
slider.addEventListener("input", () => updateFrame(slider.value));
prev.addEventListener("click", () => updateFrame(Number(slider.value) - 1));
next.addEventListener("click", () => updateFrame(Number(slider.value) + 1));
image.addEventListener("error", () => { error.hidden = false; });
updateFrame(0);
