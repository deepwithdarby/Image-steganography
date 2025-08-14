document.addEventListener('DOMContentLoaded', () => {
    const encodeImageInput = document.getElementById('encode-image-input');
    const secretMessageInput = document.getElementById('secret-message');
    const encodeButton = document.getElementById('encode-button');
    const encodedCanvas = document.getElementById('encoded-canvas');
    const downloadLink = document.getElementById('download-link');

    const decodeImageInput = document.getElementById('decode-image-input');
    const decodeButton = document.getElementById('decode-button');
    const decodedMessage = document.getElementById('decoded-message');

    encodeButton.addEventListener('click', () => {
        const imageFile = encodeImageInput.files[0];
        const message = secretMessageInput.value;

        if (!imageFile || !message) {
            alert('Please select an image and enter a message to encode.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                encodeMessage(img, message);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(imageFile);
    });

    decodeButton.addEventListener('click', () => {
        const imageFile = decodeImageInput.files[0];

        if (!imageFile) {
            alert('Please select an image to decode.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                decodeMessage(img);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(imageFile);
    });

    function encodeMessage(img, message) {
        const ctx = encodedCanvas.getContext('2d');
        encodedCanvas.width = img.width;
        encodedCanvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const data = imageData.data;
        const binaryMessage = toBinary(message + '\0'); // Add a null terminator

        if (binaryMessage.length > data.length) {
            alert('Message is too long to be encoded in this image.');
            return;
        }

        for (let i = 0; i < binaryMessage.length; i++) {
            data[i] = (data[i] & 0xFE) | parseInt(binaryMessage[i], 2);
        }

        ctx.putImageData(imageData, 0, 0);
        downloadLink.href = encodedCanvas.toDataURL('image/png');
        downloadLink.download = 'encoded-image.png';
        downloadLink.style.display = 'block';
    }

    function decodeMessage(img) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const data = imageData.data;
        let binaryMessage = '';

        for (let i = 0; i < data.length; i++) {
            binaryMessage += (data[i] & 1);
        }

        const message = fromBinary(binaryMessage);
        const nullTerminatorIndex = message.indexOf('\0');
        if (nullTerminatorIndex !== -1) {
            decodedMessage.textContent = message.substring(0, nullTerminatorIndex);
        } else {
            decodedMessage.textContent = 'No hidden message found.';
        }
    }

    function toBinary(str) {
        return str.split('').map(char => {
            return ('00000000' + char.charCodeAt(0).toString(2)).slice(-8);
        }).join('');
    }

    function fromBinary(binary) {
        return binary.match(/.{1,8}/g).map(byte => {
            return String.fromCharCode(parseInt(byte, 2));
        }).join('');
    }
});
