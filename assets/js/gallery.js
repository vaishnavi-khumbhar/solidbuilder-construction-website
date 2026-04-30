document.querySelectorAll(".gallery-item img").forEach(img => {
    img.onclick = () => {
        let popup = document.createElement("div");
        popup.style = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;justify-content:center;align-items:center;";
        
        let image = document.createElement("img");
        image.src = img.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";

        popup.appendChild(image);
        popup.onclick = () => popup.remove();

        document.body.appendChild(popup);
    }
});
