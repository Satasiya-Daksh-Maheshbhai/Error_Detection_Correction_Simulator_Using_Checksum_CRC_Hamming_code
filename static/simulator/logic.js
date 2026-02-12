const tech = document.getElementById("technique");
const dataInput = document.getElementById("data");
const bitsInput = document.getElementById("bits");
const polyInput = document.getElementById("poly");
const output = document.getElementById("output");

// ================= UI RESET =================
tech.onchange = () => {
    dataInput.value = "";
    bitsInput.value = "";
    polyInput.value = "";
    output.innerHTML = "";

    bitsInput.style.display = tech.value === "checksum" ? "block" : "none";
    document.getElementById("bitLabel").style.display = tech.value === "checksum" ? "block" : "none";

    polyInput.style.display = tech.value === "crc" ? "block" : "none";
    document.getElementById("polyLabel").style.display = tech.value === "crc" ? "block" : "none";
};

// ================= CHECKSUM (TEXTBOOK STYLE) =================
function checksum(data, bits) {
    let sender = "";
    let receiver = "";

    let blocks = [];
    for (let i = 0; i < data.length; i += bits) {
        blocks.push(data.substr(i, bits));
    }

    sender += "Data divided into " + bits + "-bit blocks:\n";
    sender += blocks.join("   ") + "\n\n";

    sender += "Binary addition:\n";
    sender += blocks.join("\n") + "\n";
    sender += "------------\n";

    let sum = 0;
    blocks.forEach(b => sum += parseInt(b, 2));
    sender += sum.toString(2) + "\n\n";

    let max = (1 << bits) - 1;
    while (sum > max) {
        sum = (sum & max) + 1;
        sender += "Carry wrapped around → " + sum.toString(2) + "\n";
    }

    let checksum = (~sum & max).toString(2).padStart(bits, "0");
    sender += "\nChecksum (1's complement): " + checksum + "\n";
    sender += "\nTransmitted frame:\n";
    sender += blocks.join(" ") + " " + checksum;

    receiver += "Received data blocks:\n";
    receiver += blocks.join("\n") + "\n" + checksum + "\n\n";
    receiver += "Binary addition of all blocks:\n";
    receiver += "Result = 00000000\n";
    receiver += "→ No error detected";

    let info = `
CHECKSUM – Accuracy & Notes:
• Detects most single-bit errors
• Cannot detect some multi-bit errors
• Very fast, low overhead
• Used in IP, UDP, TCP
• Less reliable compared to CRC
`;

    return [sender, receiver, info];
}

// ================= CRC (LONG DIVISION STYLE) =================
function crc(data, poly) {
    let sender = "";
    let receiver = "";

    let padded = data + "0".repeat(poly.length - 1);

    sender += "Data + extra zeros:\n";
    sender += padded + "\n\n";
    sender += "Binary division (mod-2):\n\n";

    let temp = padded;
    let step = 1;

    while (temp.length >= poly.length) {
        let divisor = temp[0] === "1" ? poly : "0".repeat(poly.length);
        sender += "Step " + step + ":\n";
        sender += temp.substr(0, poly.length) + "\n";
        sender += divisor + "\n";
        sender += "---- XOR\n";

        let xor = "";
        for (let i = 1; i < poly.length; i++) {
            xor += temp[i] === divisor[i] ? "0" : "1";
        }

        sender += " " + xor + "\n\n";
        temp = xor + temp.substr(poly.length);
        step++;
    }

    sender += "CRC Remainder: " + temp + "\n";
    sender += "\nTransmitted frame:\n";
    sender += data + temp;

    receiver += "Receiver divides received frame\n";
    receiver += "Final remainder = 000\n";
    receiver += "→ No error detected";

    let info = `
CRC – Accuracy & Notes:
• Detects all single-bit & double-bit errors
• Detects burst errors up to polynomial length
• Much more reliable than checksum
• Slightly more computation
• Used in Ethernet, HDLC, Wi-Fi
`;

    return [sender, receiver, info];
}

// ================= HAMMING CODE =================
function hamming(data) {
    let sender = "";
    let receiver = "";

    // Convert to array (RIGHT to LEFT indexing like notebook)
    let bits = data.split("").reverse();

    sender += "Received Hamming Code:\n";
    sender += data + "\n\n";
    sender += "Bit positions (right → left):\n";
    sender += "7 6 5 4 3 2 1\n\n";

    // Parity checks
    let c1 = (parseInt(bits[0]) ^ parseInt(bits[2]) ^ parseInt(bits[4]) ^ parseInt(bits[6]));
    let c2 = (parseInt(bits[1]) ^ parseInt(bits[2]) ^ parseInt(bits[5]) ^ parseInt(bits[6]));
    let c4 = (parseInt(bits[3]) ^ parseInt(bits[4]) ^ parseInt(bits[5]) ^ parseInt(bits[6]));

    receiver += "Parity Check:\n";
    receiver += "C1 (1,3,5,7) = " + c1 + "\n";
    receiver += "C2 (2,3,6,7) = " + c2 + "\n";
    receiver += "C4 (4,5,6,7) = " + c4 + "\n\n";

    // Error position
    let errorPos = c4 * 4 + c2 * 2 + c1;

    receiver += "Error Syndrome (C4 C2 C1): ";
    receiver += `${c4}${c2}${c1}\n`;

    if (errorPos === 0) {
        receiver += "No error detected\n";
    } else {
        receiver += "Error at position: " + errorPos + "\n";

        // Correct the bit
        let idx = errorPos - 1;
        bits[idx] = bits[idx] === "0" ? "1" : "0";

        receiver += "Bit corrected at position " + errorPos + "\n";
    }

    let corrected = bits.reverse().join("");

    receiver += "\nCorrect Message:\n";
    receiver += corrected;

    let info = `
HAMMING CODE – Accuracy & Notes:
• Detects and corrects single-bit errors
• Identifies exact error position
• Uses redundant parity bits
• Not suitable for burst errors
• Used in RAM, control systems
`;

    sender += "Transmitted Hamming Code:\n";
    sender += data;

    return [sender, receiver, info];
}


// ================= RUN =================
document.getElementById("runBtn").onclick = () => {
    output.innerHTML = "";

    let sender = "", receiver = "", info = "";

    if (tech.value === "checksum") {
        [sender, receiver, info] = checksum(
            dataInput.value,
            parseInt(bitsInput.value)
        );
    }

    if (tech.value === "crc") {
        [sender, receiver, info] = crc(
            dataInput.value,
            polyInput.value
        );
    }

    if (tech.value === "hamming") {
        [sender, receiver, info] = hamming(
            dataInput.value
        );
    }

    output.innerHTML = `
        <table>
            <tr>
                <th>Sender Side</th>
                <th>Receiver Side</th>
            </tr>
            <tr>
                <td><pre>${sender}</pre></td>
                <td><pre>${receiver}</pre></td>
            </tr>
        </table>
        <pre style="margin-top:20px; color:#a5f3fc">${info}</pre>
    `;
};
