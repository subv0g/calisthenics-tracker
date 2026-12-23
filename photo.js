function pickPhoto(id) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.onchange = () => {
    const img = new Image();
    img.onload = () => {
      // Make the picture small so it fits in phone storage
      const scale = Math.min(1, 500 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      try {
        localStorage.setItem(id, canvas.toDataURL("image/jpeg", 0.7));
        render();
      } catch (e) {
        alert("Storage is full. Photo not saved.");
      }
    };
    img.src = URL.createObjectURL(input.files[0]);
  };
  input.click();
}

const showDayBeforePhotos = showDay;
showDay = function (i) {
  showDayBeforePhotos(i);
  screen.querySelectorAll("div.card").forEach((card, j) => {
    const id = `photo-${i}-${j}`;
    const saved = localStorage.getItem(id);
    if (saved) {
      const picture = new Image();
      picture.src = saved;
      picture.style.cssText = "width:100%;border-radius:12px;margin-bottom:10px";
      card.prepend(picture);
    }
    const b = document.createElement("button");
    b.className = "b";
    b.textContent = saved ? "📷 CHANGE PHOTO" : "📷 ADD PHOTO";
    b.onclick = () => pickPhoto(id);
    card.appendChild(b);
  });
};
render();
