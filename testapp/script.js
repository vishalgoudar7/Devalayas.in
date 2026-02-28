function vote(option) {
  const email = document.getElementById("email").value;
  const mobile = document.getElementById("mobile").value;

  if (!email || !mobile) {
    document.getElementById("message").textContent =
      "Please enter your email and mobile number before voting!";
    return;
  }

  if (localStorage.getItem("hasVoted")) {
    document.getElementById("message").textContent = "You have already voted!";
    return;
  }

  // Save vote to Google Sheets
  sendVoteToGoogleSheets(email, mobile, option);

  localStorage.setItem("hasVoted", true);
  document.getElementById(
    "message"
  ).textContent = `Thank you for voting for ${option}!`;

  // Disable buttons after voting
  const buttons = document.querySelectorAll(".buttons button");
  buttons.forEach((button) => (button.disabled = true));
}

function sendVoteToGoogleSheets(email, mobile, option) {
  const scriptURL = "https://script.google.com/macros/s/AKfycbyY37KMpQM4tVcv586FDzbmgH6wxE7wQgJmIaD9hIb3xQywhyDzL_AZXkOxLt36rLRg/exec";
  const voteData = { email, mobile, vote: option };

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(voteData),
    headers: {
      "Content-Type": "application/json"
    }
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Success:", data);
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}
