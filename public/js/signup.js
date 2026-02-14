document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("regform");
  
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); // Stop default form submission
  
      // Get field values
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
  
      // Basic validation
      if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
      }
  
   
  
      if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
      }
  
      // Prepare form data
      const formData = { name, email, password };
  
      try {
        const response = await fetch("/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
  
        const data = await response.json();
  
        if (response.ok) {
          alert("Signup successful!");
          form.reset();
          window.location.href = "/login"; // redirect if desired
        } else {
          alert(data.message || "Signup failed. Try again.");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Something went wrong. Please try again later.");
      }
    });
  });
  