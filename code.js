"use strict";

let photoList = [];
let currentIndex = 0;
let slideShowInterval = null;

window.onload = function () {
    main();
};

function main() {
    // Load Photos (Local Folder)
    document.querySelector('#localLoad').addEventListener('click', loadPhotos);

    // Load Photos (JSON File)
    document.querySelector('#loadJSON').addEventListener('click', loadJSON);

    // Iterating through photos
    document.querySelector('#first').addEventListener('click', showFirstPhoto);
    document.querySelector('#last').addEventListener('click', showLastPhoto);
    document.querySelector('#next').addEventListener('click', nextPhoto);
    document.querySelector('#prev').addEventListener('click', previousPhoto);

    // SlideShow functionality
    document.querySelector('#slide').addEventListener('click', startSlideShow);
    document.querySelector('#randSlide').addEventListener('click', startRandomSlideShow);
    document.querySelector('#stopSlide').addEventListener('click', stopSlideShow);

    // Reset Form Values
    document.querySelector('#reset').addEventListener('click', resetForm);

    // Clicking on the image to go to the next photo
    document.querySelector('#pics').addEventListener('click', nextPhoto);
}

function loadPhotos() {
    const folder = document.querySelector('#displayFolder').value;
    const commonName = document.querySelector('#commonName').value;
    const start = parseInt(document.querySelector('#startPic').value);
    const end = parseInt(document.querySelector('#endPic').value);

    if (!validateRange(start, end)) {
        handleError("Error: Invalid Range");
        return;
    }

    photoList = [];
    for (let i = start; i <= end; i++) {
        photoList.push(`${folder}${commonName}${i}.jpg`);
    }

    currentIndex = 0;
    displayPhoto(currentIndex);
    updateStatus("Photo Viewer System");
}

function showFirstPhoto() {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }
    currentIndex = 0;
    displayPhoto(currentIndex);
}

function showLastPhoto() {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }
    currentIndex = photoList.length - 1;
    displayPhoto(currentIndex);
}

function nextPhoto() {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }
    currentIndex = (currentIndex + 1) % photoList.length;
    displayPhoto(currentIndex);
}

function previousPhoto() {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }
    currentIndex = (currentIndex - 1 + photoList.length) % photoList.length;
    displayPhoto(currentIndex);
}

function loadJSON() {
    const jsonFileURL = document.querySelector('#jsonFile').value;

    if (!jsonFileURL) {
        handleError("Error: Please provide a JSON file URL");
        return;
    }

    fetch(jsonFileURL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            if (!data.images || !Array.isArray(data.images)) {
                throw new Error("Invalid JSON format: Expected an 'images' array");
            }
            photoList = [];
            for (let i = 0; i < data.images.length; i++) {
                if (data.images[i].imageURL) {
                    photoList.push(data.images[i].imageURL);
                }
            }
            if (photoList.length === 0) {
                throw new Error("No valid image URLs found in the JSON file");
            }
            currentIndex = 0;
            displayPhoto(currentIndex);
            updateStatus("Photo Viewer System - JSON Loaded");
        })
        .catch(error => {
            handleError(`Error: ${error.message}`);
        });
}

function startSlideShow() {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }
    stopSlideShow();
    slideShowInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % photoList.length;
        displayPhoto(currentIndex);
    }, 1000);
}

function startRandomSlideShow() {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }
    stopSlideShow();
    slideShowInterval = setInterval(() => {
        currentIndex = Math.floor(Math.random() * photoList.length);
        displayPhoto(currentIndex);
    }, 1000);
}

function stopSlideShow() {
    if (slideShowInterval) {
        clearInterval(slideShowInterval);
        slideShowInterval = null;
    }
}

function resetForm() {
    stopSlideShow();
    photoList = [];
    currentIndex = 0;
    document.querySelector('#displayFolder').value = "umcp/";
    document.querySelector('#commonName').value = "college";
    document.querySelector('#startPic').value = "2";
    document.querySelector('#endPic').value = "4";
    document.querySelector('#jsonFile').value = "";
    const imgElement = document.querySelector('#pics');
    imgElement.src = "InitialImage.jpg";
    const displayPhotoField = document.querySelector('#displayPhoto');
    displayPhotoField.value = "InitialImage.jpg";
    updateStatus("Photo Viewer System");
}

function displayPhoto(index) {
    if (photoList.length === 0) {
        handleError("Error: you must load data first");
        return;
    }

    const imgElement = document.querySelector('#pics');
    imgElement.src = photoList[index];

    const displayPhotoField = document.querySelector('#displayPhoto');
    displayPhotoField.value = photoList[index];
}

function validateRange(start, end) {
    return end >= start && start > 0;
}

function handleError(message) {
    const messageElement = document.querySelector('#message');
    messageElement.textContent = message;
    messageElement.style.color = 'red';
}

function updateStatus(message) {
    const messageElement = document.querySelector('#message');
    messageElement.textContent = message;
    messageElement.style.color = 'red';
}