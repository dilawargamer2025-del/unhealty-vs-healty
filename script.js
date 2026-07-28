const URL = "https://teachablemachine.withgoogle.com/models/AtodpSN-1/";

let model;
let maxPredictions;

async function loadModel() {
    if(model) return;

    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();
}

document.getElementById("imageUpload").addEventListener("change", function(event){

    const file = event.target.files[0];

    if(file){
        const reader = new FileReader();

        reader.onload = function(e){
            document.getElementById("previewImage").src = e.target.result;
        }

        reader.readAsDataURL(file);
    }

});

async function predict(){

    await loadModel();

    const image = document.getElementById("previewImage");

    if(image.src==""){
        alert("Please upload an image.");
        return;
    }

    const prediction = await model.predict(image);

    prediction.sort((a,b)=>b.probability-a.probability);

    document.getElementById("result").innerHTML =
        "Prediction: <br><span style='color:green'>" +
        prediction[0].className +
        "</span><br>" +
        (prediction[0].probability*100).toFixed(2) + "%";

    let html="";

    prediction.forEach(p=>{
        html += `<div>${p.className} : ${(p.probability*100).toFixed(2)}%</div>`;
    });

    document.getElementById("prediction-list").innerHTML=html;
}