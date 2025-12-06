const colorInput = document.getElementById("color");
const fontSelect = document.getElementById("font");
const iconInput = document.getElementById("icon");
const frame = document.getElementById("previewFrame");
const finalUrl = document.getElementById("finalUrl");

function updatePreview() {
    const params = new URLSearchParams();
    if (colorInput.value.trim()) params.set("color", colorInput.value.trim().replace(/#/g, ''));
    if (fontSelect.value.trim()) params.set("font", fontSelect.value.trim());

    if (!iconInput.checked) params.set("icon", iconInput.checked ? "1" : "0");

    const qs = params.toString();
    const url = qs ? `overlay.html?${qs}` : `overlay.html`;
    frame.src = url;
    finalUrl.value = window.location.origin + "/clock/" + url;
}

fontSelect.addEventListener("change", updatePreview);
colorInput.addEventListener("input", updatePreview);
iconInput.addEventListener("change", updatePreview);

async function listSystemFonts() {
    if (!("queryLocalFonts" in window)) {
        console.log("Font Access API not supported.");
        return [];
    }

    const fonts = await window.queryLocalFonts();
    return fonts.map(f => f.fullName);
}



window.addEventListener("DOMContentLoaded", () => {
    listSystemFonts().then(console.log);

    const finalUrlField = document.getElementById("finalUrl");
    if (finalUrlField && !finalUrlField.value.trim()) {
        finalUrlField.value = window.location.origin + "/clock/overlay.html";
    }
    updatePreview();
});