const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const genBtn = document.getElementById("genBtn");
const downlaodBtn = document.getElementById("downloadBtn");


const qrContainer = document.querySelector(".qr-body");

let size = sizes.value;
genBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    isEmptyinput();
});

sizes.addEventListener("change", (e)=>{
    size = e.target.value;
    isEmptyinput();
});

downlaodBtn.addEventListener("click", ()=>{
    let img = document.querySelector(".qr-body img");

    if(img !== null){
        let imgAttr = img.getAttribute("src")
        downlaodBtn.setAttribute("herf", imgAttr)
    }
    else{
        downlaodBtn.setAttribute("herf", `${document.querySelector("canvas").toDataURL()}`);
    }
})

function isEmptyinput(){
    // if(qrText.value.length > 0){
    //     generateQRCode()
    // }
    // else{
    //     alert("Enter Your URL or Text To Generate Your QR Code")
    // }

    qrText.value.length > 0 ? generateQRCode() : alert("Enter Your URL or Text To Generate Your QR Code")
}

function generateQRCode(){
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text:qrText.value,
        height:size,
        width:size,
        colorLight: "#fff",
        colorDark: "#000"
    });
};

