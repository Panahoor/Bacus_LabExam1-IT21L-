function getInputs() {
    let name = document.getElementById("fullname").value.toUpperCase();
    let year = document.getElementById("year").value;
    let course = document.getElementById("course").value.toUpperCase();
    let key = parseInt(document.getElementById("key").value);

    let error = document.getElementById("error");
    error.textContent = "";

    // Better validation
    if (!name || !year || !course || isNaN(key)) {
        error.textContent = "All fields are required!";
        return null;
    }

    if (key < 1 || key > 25) {
        error.textContent = "Key must be between 1 and 25!";
        return null;
    }

    // FIX: use backticks
    let combined = `${name} | ${year} | ${course}`;
    document.getElementById("plaintext").textContent = combined;

    return { text: combined, key: key };
}

function clearFields() {
    document.getElementById("fullname").value = "";
    document.getElementById("year").value = "";
    document.getElementById("course").value = "";
    document.getElementById("key").value = "";

    document.getElementById("plaintext").textContent = "";
    document.getElementById("output").textContent = "";
    document.getElementById("error").textContent = "";
}


function caesarCipher(text, key, encrypt = true) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char >= 'A' && char <= 'Z') {
            let base = 65;
            let shift = encrypt ? key : -key;

            let newChar = String.fromCharCode(
                ((char.charCodeAt(0) - base + shift + 26) % 26) + base
            );

            result += newChar;
        } else {
            result += char;
        }
    }

    return result;
}

function encrypt() {
    let data = getInputs();
    if (!data) return;

    let cipher = caesarCipher(data.text, data.key, true);
    document.getElementById("output").textContent = cipher;
}

function decrypt() {
    let key = parseInt(document.getElementById("key").value);
    let cipherText = document.getElementById("output").textContent;

    let error = document.getElementById("error");
    error.textContent = "";

    if (!cipherText) {
        error.textContent = "No encrypted text to decrypt!";
        return;
    }

    if (!key || key < 1 || key > 25) {
        error.textContent = "Key must be between 1 and 25!";
        return;
    }

    let plain = caesarCipher(cipherText, key, false);

    document.getElementById("output").textContent = plain;
    document.getElementById("plaintext").textContent = plain;
}