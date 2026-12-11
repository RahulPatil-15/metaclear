const $ = (id) => document.getElementById(id);
const fileInput = $("fileInput");
const canvas = $("canvas");
let current = 0;

function reset() {
    current++;
    fileInput.value = "";
    $("result").hidden = true;
    $("picker").hidden = false;
    $("pickError").textContent = "";
    $("status").textContent = "";
    $("metaOutput").textContent = "";
    $("downloadBtn").disabled = true;
}

function addRow(label, value) {
    const row = document.createElement("div");
    row.className = "row";
    const name = document.createElement("span");
    const text = document.createElement("span");
    name.textContent = label;
    text.textContent = value;
    row.append(name, text);
    $("metaOutput").append(row);
}

function showData(data) {
    $("metaOutput").textContent = "";
    if (!data) return addRow("Metadata", "None found");

    const hasGps = data.latitude !== undefined;
    addRow("Location", hasGps ? data.latitude.toFixed(4) + ", " + data.longitude.toFixed(4) : "Not found");
    addRow("Device", [data.Make, data.Model].filter(Boolean).join(" ") || "Not found");
    addRow("Taken", data.DateTimeOriginal ? data.DateTimeOriginal.toLocaleString() : "Not found");
    addRow("Software", data.Software || "Not found");
    addRow("Total fields", Object.keys(data).length);
}

fileInput.addEventListener("change", function () {
    const file = fileInput.files[0];
    if (!file) return;
    reset();
    const id = current;
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = async function () {
        URL.revokeObjectURL(url);
        const data = await exifr.parse(file).catch(() => null);
        if (id !== current) return;

        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d").drawImage(img, 0, 0);
        showData(data);

        $("picker").hidden = true;
        $("result").hidden = false;
        const fits = $("result").offsetHeight < window.innerHeight - 80;
        $("result").scrollIntoView({ behavior: "smooth", block: fits ? "center" : "start" });
    };

    img.onerror = function () {
        $("pickError").textContent = "This image format is not supported by your browser.";
    };

    img.src = url;
});

$("cleanBtn").addEventListener("click", function () {
    $("metaOutput").textContent = "";
    addRow("Metadata", "Removed");
    $("status").textContent = "Your clean copy is ready.";
    $("downloadBtn").disabled = false;
});

$("downloadBtn").addEventListener("click", function () {
    canvas.toBlob(function (blob) {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "clean-image.png";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }, "image/png");
});

$("closeBtn").addEventListener("click", function () {
    reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        watcher.unobserve(entry.target);
    });
}, { threshold: 0.2 });

document.querySelectorAll(".section h2, .card, details").forEach(function (el) {
    el.classList.add("reveal");
    watcher.observe(el);
});