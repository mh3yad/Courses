const imageNumber = document.getElementById("imageNumber");
const generateBtn = document.getElementById("generate");
const imagesDiv = document.getElementById("imagesDiv");



generateBtn.addEventListener('click', generateImages);


function generateImages() {
    const numOfImages = imageNumber.value; // 3 0 1 2
    //for loop
    let images = [];
    let imagesNumber = [];
    for (let i = 0; i < numOfImages; i++) {
        let random = Math.floor(Math.random() * 14 + 1); 

        while (imagesNumber.includes(random)) {
            random = Math.floor(Math.random() * 14 + 1)
        }
        imagesNumber.push(random);
        

        images.push('<img width="50px" src=images/'+random+'.jpg>');
    }
    imagesDiv.innerHTML = images;
}
