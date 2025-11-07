document.getElementById("runBtn").addEventListener("click", () => {
  const output = document.getElementById("output");
  output.innerHTML = ""; 

  const profile = {
    name: "Amar Gaikwad",
    age: 27,
    skills: ["HTML", "CSS", "JavaScript"],
    contact: {
      email: "gaikwadamar43@gmail.com",
      phone: "7385251982"
    }
  };

  output.innerHTML += `<strong>🧾 My Profile Details:</strong><br>`;

  for (let key in profile) {
    const value = profile[key];

    if (typeof value === "object") {
      output.innerHTML += `<strong>${key}:</strong> ${JSON.stringify(value, null, 2)}<br>`;
    } else {
      output.innerHTML += `<strong>${key}:</strong> ${value}<br>`;
    }
  }
});
