# Error Detection & Correction Simulator Using Checksum, CRC & Hamming Code
# 📌 Project Overview

This project is a simulation of different error detection and correction techniques used in Computer Networks and Data Communication.

The system allows users to input binary data and apply various techniques such as:

Checksum

Cyclic Redundancy Check (CRC)

Hamming Code

It demonstrates how errors are detected and corrected during data transmission.

# 🎯 Objectives

To understand how data transmission errors occur.

To implement different error detection and correction techniques.

To compare the working of Checksum, CRC, and Hamming Code.

To simulate real-time communication error handling.

# ⚙️ Techniques Implemented
## 1️⃣ Checksum

Divides data into equal segments.

Adds all segments using binary addition.

Takes 1’s complement of the final sum.

At receiver side, data + checksum is added again.

If result contains all 1’s → No error.

Otherwise → Error detected.

## 2️⃣ Cyclic Redundancy Check (CRC)

Uses binary polynomial division.

Sender appends CRC remainder to original data.

Receiver divides received data by same generator polynomial.

If remainder = 0 → No error.

If remainder ≠ 0 → Error detected.

## 3️⃣ Hamming Code

Adds parity bits at specific positions (2ⁿ positions).

Detects and corrects single-bit errors.

Receiver recalculates parity bits.

If error exists → Position of error is identified.

Corrects the error automatically.

# 🖥️ Features

User-friendly input of binary data.

Step-by-step calculation display.

Shows intermediate steps (addition/division/parity calculation).

Displays whether error is detected or corrected.

Educational simulation for learning purpose.

# 📊 Comparison of Techniques

Checksum → Detects errors but cannot correct.

CRC → Strong error detection capability.

Hamming Code → Detects and corrects single-bit error.

CRC is more reliable than Checksum.

Hamming Code is used when correction is required.

# 🚀 Applications

Computer Networks

Data Communication Systems

Error detection in digital transmission

Networking laboratory simulations

Educational tools for students

# 🛠️ Technologies Used

Python / Django (Backend Logic)

HTML

CSS

JavaScript

Binary operations and bitwise calculations

# 📚 Learning Outcomes

Understanding of binary arithmetic.

Knowledge of error detection mechanisms.

Practical implementation of networking concepts.

Improved problem-solving skills in data communication.

# 🔮 Future Improvements

Add GUI-based animation for better visualization.

Implement more techniques like VRC, LRC, 2D Parity.

Add performance comparison graph.

Deploy as a web application.

# 📌 Conclusion

This project provides a clear understanding of how errors are detected and corrected in digital communication.
It helps students learn theoretical concepts through practical simulation of Checksum, CRC, and Hamming Code techniques.

# Sample Output :
<img width="818" height="870" alt="image" src="https://github.com/user-attachments/assets/b58e54b5-dd91-4e84-99c9-9e955cc82538" />
<img width="8086" height="4518" alt="127 0 0 1_8000_" src="https://github.com/user-attachments/assets/7516907e-cd2a-41e2-b78b-1e3a3513af0a" />
<img width="963" height="853" alt="image" src="https://github.com/user-attachments/assets/b8393e13-ece8-45df-a2c0-ec68a54eab60" />

