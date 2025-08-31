
function buttonClick1() {
    alert('Hello');
}


function paraClick() {
    var text = document.querySelector('#paraId');
    text.innerHTML = 'This is the second text of the paragraph.';
}


function ImageClick() {
    var image = document.querySelector('#imageId');
 image.src = '../js/images/rainyday.jpg';
    image.alt = 'New Image';
}
