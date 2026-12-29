/** 
1. CREATE validUser object
   → Store demo username and password

2. CREATE getUserInput()
   → Get username input
   → Get password input
   → Read and trim username
   → CREATE user object
   → RETURN user object

3. CREATE validateInput(user)
   → Receive user object
   → CHECK if username is empty
   → CHECK if password is empty
   → IF any field is empty:
       → RETURN false
   → ELSE:
       → RETURN true

4. CREATE checkCredentials(user)
   → Receive user object
   → Compare entered username with stored username
   → Compare entered password with stored password
   → IF both match:
       → RETURN true
   → ELSE:
       → RETURN false

5. CREATE loginSuccess()
   → Get message container
   → Display successful login message
   → Set message color to green

6. CREATE loginFailure()
   → Get message container
   → Display invalid credentials message
   → Set message color to red

7. CREATE handleLogin(event)
   → Prevent default form submission
   → Call getUserInput()
   → Store returned user object
   → Call validateInput(user)

   → IF validation fails:
       → Display empty field error
       → STOP execution

   → Call checkCredentials(user)

   → IF credentials match:
       → Call loginSuccess()
   → ELSE:
       → Call loginFailure()

8. CONNECT FORM EVENT
   → Attach submit event to login form
   → Execute handleLogin() on form submission 
*/

const validUser = {
    username: "admin",
    password: "12345"
};

function getUserInput() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    return {
        username: username,
        password: password
    };
}

function validateInput(user) {
    if (user.username === "" || user.password === "") {
        return false;
    }
    return true;
}

function checkCredentials(user) {
    return (
        user.username === validUser.username &&
        user.password === validUser.password
    );
}

function loginSuccess() {
    let message = document.getElementById("message");

    message.textContent = "Login Successful";
    message.style.color = "green";

    alert("Login Successful");
}

function loginFailure() {
    let message = document.getElementById("message");

    message.textContent = "Invalid username or password";
    message.style.color = "red";

    alert("Invalid username or password");
}

function handleLogin(event) {
    event.preventDefault();

    let user = getUserInput();

    if (!validateInput(user)) {
        document.getElementById("message").textContent =
            "Please fill in all fields.";

        document.getElementById("message").style.color = "red";
        return;
    }

    if (checkCredentials(user)) {
        loginSuccess();
    } else {
        loginFailure();
    }
}

document.getElementById("loginForm").addEventListener("submit", handleLogin);