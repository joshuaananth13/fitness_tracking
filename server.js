<script>
  const form = document.querySelector("form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = {
      name: form.name.value,
      age: form.age.value,
      gmail: form.gmail.value,
      gender: form.gender.value,
    };

    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message);
        form.reset();
      } else {
        alert("Failed to register. Please try again.");
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  });
</script>
