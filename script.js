document.getElementById("downloadBtn").addEventListener("click", function() {
  const resumeContent = document.querySelector(".resume-container").innerHTML;
  const blob = new Blob([resumeContent], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Divya_Krupa_Resume.html";
  link.click();
});
