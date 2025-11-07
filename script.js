// --- 🔑 Parent Class: Password (Remains the same as before) ---
class Password {
  static LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
  static UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  static NUMBERS = "0123456789";
  static SPECIAL = "!@#$%^&*()-_+=[]{}|;:,.<>?";

  constructor(length, characterSet, requiredSets = [], requiredMnemonic = []) {
    this.length = length;
    this.characterSet = characterSet;
    this.requiredSets = requiredSets;
    this.requiredMnemonic = requiredMnemonic;
  }

  generate() {
    if (this.requiredMnemonic.length > 0) {
      return this._generateFunny();
    }

    let password = "";

    // 1. Add one character from each REQUIRED set
    this.requiredSets.forEach((set) => {
      if (set.length > 0) {
        password += this._getRandomChar(set);
      }
    });

    // 2. Fill the remaining length
    const remainingLength = this.length - password.length;
    for (let i = 0; i < remainingLength; i++) {
      password += this._getRandomChar(this.characterSet);
    }

    // 3. Shuffle
    return this._shuffleString(password);
  }

  _generateFunny() {
    let password = this.requiredMnemonic
      .join(this._getRandomChar(Password.SPECIAL))
      .toLowerCase();
    password = password
      .split("")
      .map((char) => (Math.random() > 0.6 ? char.toUpperCase() : char))
      .join("");
    while (password.length < this.length) {
      password += this._getRandomChar(Password.NUMBERS + Password.SPECIAL);
    }
    return password.substring(0, this.length);
  }

  _getRandomChar(chars) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    return chars[randomIndex];
  }

  _shuffleString(str) {
    let array = str.split("");
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join("");
  }
}

// --- 👶 Child Classes (Remain the same as before) ---

class GenerateWeakPassword extends Password {
  constructor() {
    const length = 8;
    const requiredSets = [Password.LOWERCASE, Password.NUMBERS];
    const characterSet = Password.LOWERCASE + Password.NUMBERS;
    super(length, characterSet, requiredSets);
  }
}

class GenerateStrongPassword extends Password {
  constructor() {
    const length = 12;
    const requiredSets = [
      Password.LOWERCASE,
      Password.UPPERCASE,
      Password.SPECIAL,
    ];
    const characterSet =
      Password.LOWERCASE +
      Password.UPPERCASE +
      Password.NUMBERS +
      Password.SPECIAL;
    super(length, characterSet, requiredSets);
  }
}

class GenerateSuperstrongPassword extends Password {
  constructor() {
    const length = 18;
    const requiredSets = [
      Password.LOWERCASE,
      Password.UPPERCASE,
      Password.NUMBERS,
      Password.SPECIAL,
    ];
    const characterSet =
      Password.LOWERCASE +
      Password.UPPERCASE +
      Password.NUMBERS +
      Password.SPECIAL;
    super(length, characterSet, requiredSets);
  }
}

class GenerateFunnyPassword extends Password {
  constructor() {
    const length = 15;
    const mnemonicParts = ["Coffee", "Ninja", "Code", "Panda", "Moon"];
    super(length, "", [], mnemonicParts);
  }
}

// --- 🔗 DOM Integration and Event Listener (UPDATED SECTION) ---

document.addEventListener("DOMContentLoaded", () => {
  const passwordInput = document.getElementById("exampleInputPassword1");
  const checkMeOutCheckbox = document.getElementById("exampleCheck1"); // Get the checkbox
  const form = document.querySelector("form");

  // Create new buttons dynamically for password generation options
  const buttonContainer = document.createElement("div");
  buttonContainer.className = "d-flex justify-content-between mt-3 mb-3";

  const options = [
    { label: "Weak", class: GenerateWeakPassword, color: "warning" },
    { label: "Strong", class: GenerateStrongPassword, color: "primary" },
    {
      label: "Super Strong",
      class: GenerateSuperstrongPassword,
      color: "danger",
    },
    { label: "Funny", class: GenerateFunnyPassword, color: "success" },
  ];

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `btn btn-sm btn-${option.color} me-2`;
    button.textContent = `Generate ${option.label}`;

    button.addEventListener("click", (e) => {
      e.preventDefault();
      const generator = new option.class();
      const newPassword = generator.generate();
      passwordInput.value = newPassword;
      // Ensure input type is 'password' after generating, unless checked
      passwordInput.type = checkMeOutCheckbox.checked ? "text" : "password";
      console.log(`Generated ${option.label} Password: ${newPassword}`);
    });
    buttonContainer.appendChild(button);
  });

  // Insert the generation buttons
  const submitButton = form.querySelector(".btn-primary");
  form.insertBefore(buttonContainer, submitButton);

  // --- NEW LOGIC: Toggle Password Visibility ---
  checkMeOutCheckbox.addEventListener("change", () => {
    if (checkMeOutCheckbox.checked) {
      // If checked, show the characters
      passwordInput.type = "text";
    } else {
      // If unchecked, hide the characters (show dots)
      passwordInput.type = "password";
    }
  });
  // --- END NEW LOGIC ---

  // Prevent default form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form submitted (functionality disabled for demonstration).");
    // You can add your form submission logic here if needed
    console.log("Form submitted");
    // Optionally, you can reset the form or perform other actions
    form.reset();
  });
});
