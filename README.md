# Image Steganography Website

This project is a fully functional image steganography website that allows you to hide a secret message within an image and decode a hidden message from an image. Steganography is the practice of concealing a message within another message or a file. This tool uses the Least Significant Bit (LSB) technique to embed the secret message into the image's pixel data.

## Features

- **Encode**: Hide a secret message in an image.
- **Decode**: Reveal a secret message from an image.
- **User-Friendly Interface**: Simple and intuitive design for easy use.
- **Downloadable Image**: Download the encoded image with the hidden message.

## How to Use

### Encode a Message

1.  **Upload an Image**: Click the "Upload Image" button and select an image file from your computer.
2.  **Enter a Secret Message**: Type the message you want to hide in the "Secret Message" text area.
3.  **Encode**: Click the "Encode" button to embed the message into the image.
4.  **Download the Image**: The encoded image will appear below. Click the "Download Encoded Image" link to save it to your computer.

### Decode a Message

1.  **Upload an Image**: Click the "Upload Image to Decode" button and select an image that you suspect has a hidden message.
2.  **Decode**: Click the "Decode" button to extract the hidden message.
3.  **View the Message**: The decoded message will appear in the "Decoded Message" section.

## Technical Details

The steganography technique used in this project is **Least Significant Bit (LSB) insertion**. This method works by replacing the least significant bit of each color component (red, green, and blue) in a pixel with a bit from the secret message. Since modifying the LSB of a pixel results in a very small change in color, the difference is often imperceptible to the human eye.

The secret message is converted to its binary representation and then embedded into the image's pixel data. A null terminator is added to the end of the message to signify its end during the decoding process.
