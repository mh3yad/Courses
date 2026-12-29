const generateBtn = document.getElementById("generateBtn");
generateBtn.addEventListener("click", generateImages);

function generateImages() {

    const numOfImages = document.getElementById("numOfImages").value;

    const imageList = document.getElementById("imageList");
    
    const values = [];
    const images = [];
    let value;
    
   
    for(let i = 0; i < numOfImages; i++){
        
        // do {
        value = Math.floor(Math.random() * 14) + 1;
        // } while (values.includes(value));
    
        values.push(value);
        images.push(`<img class="img" src="images/${value}.jpg" alt="Image ${value}">`);
    }

    imageList.innerHTML = images;
}

// The Generate button runs the function when clicked
