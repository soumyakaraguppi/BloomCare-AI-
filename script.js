
const flowerInput = document.getElementById("flowerImage");
const preview = document.getElementById("preview");
const result = document.getElementById("result");

flowerInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file && file.type.startsWith("image/")) {
        preview.innerHTML = "";

        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        img.alt = "Selected flower";

        preview.appendChild(img);
        result.textContent = "Flower image uploaded successfully. AI model is not connected yet.";
    }
});

document.getElementById("detectButton").addEventListener("click", function () {
    if (!flowerInput.files.length) {
        result.textContent = "Please upload a flower image first.";
    } else {
        result.textContent = "Image preview ready. AI detection model will be connected in the next development stage.";
    }
});
