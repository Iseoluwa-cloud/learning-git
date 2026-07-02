// ATM Machine Simulation

// Initial Data
let correctPin = "1234";
let balance = 50000;
let attempts = 0;
let maxAttempts = 3;

// Step 1: Ask user to enter PIN
while (attempts < maxAttempts) {
    let enteredPin = prompt("Enter your 4-digit PIN:");

    if (enteredPin === correctPin) {
        alert("Login successful!");

        let isRunning = true;

        // Step 2: Show ATM Menu repeatedly until user exits
        while (isRunning) {
            let choice = prompt(
                "===== ATM MENU =====\n" +
                "1. Check Balance\n" +
                "2. Withdraw Money\n" +
                "3. Deposit Money\n" +
                "4. Change PIN\n" +
                "5. Exit\n\n" +
                "Enter your choice:"
            );

            switch (choice) {
                case "1":
                    // Check Balance
                    alert("Your current balance is ₦" + balance);
                    break;

                case "2":
                    // Withdraw Money
                    let withdrawAmount = Number(
                        prompt("Enter amount to withdraw:")
                    );

                    if (withdrawAmount <= 0) {
                        alert("Withdrawal amount must be greater than zero.");
                    } else if (withdrawAmount > balance) {
                        alert("Insufficient balance.");
                    } else {
                        balance -= withdrawAmount;
                        alert(
                            "Withdrawal successful!\n" +
                            "Amount: ₦" + withdrawAmount +
                            "\nNew Balance: ₦" + balance
                        );
                    }
                    break;

                case "3":
                    // Deposit Money
                    let depositAmount = Number(
                        prompt("Enter amount to deposit:")
                    );

                    if (depositAmount <= 0) {
                        alert("Deposit amount must be greater than zero.");
                    } else {
                        balance += depositAmount;
                        alert(
                            "Deposit successful!\n" +
                            "Amount: ₦" + depositAmount +
                            "\nNew Balance: ₦" + balance
                        );
                    }
                    break;

                case "4":
                    // Change PIN
                    let newPin = prompt("Enter your new 4-digit PIN:");

                    if (
                        newPin.length === 4 &&
                        !isNaN(newPin)
                    ) {
                        correctPin = newPin;
                        alert("PIN changed successfully!");
                    } else {
                        alert("PIN must be exactly 4 digits.");
                    }
                    break;

                case "5":
                    // Exit
                    alert("Thank you for using our ATM.");
                    isRunning = false;
                    break;

                default:
                    // Invalid Option
                    alert("Invalid option. Please select 1 to 5.");
            }
        }

        // Stop checking PIN after successful login
        break;
    } else {
        attempts++;
        let remaining = maxAttempts - attempts;

        if (remaining > 0) {
            alert(
                "Incorrect PIN.\n" +
                "You have " + remaining + " attempt(s) remaining."
            );
        } else {
            alert("Your account has been locked after 3 failed attempts.");
        }
    }
}