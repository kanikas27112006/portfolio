const projects = [
  {
    title: "AQUADEFENDER",
    desc: "IoT-based system using TDS, pH, turbidity sensors with automatic water cutoff.",
    link: "smart-water.html"
  },
  {
    title: "VLSI ALU Design",
    desc: "Designed 8-bit ALU using Verilog with testbench.",
    link: "#"
  },
  {
    title: "Traffic Light Controller",
    desc: "FSM-based controller designed in Verilog HDL.",
    link: "#"
  }
];

const container = document.getElementById("project-container");

projects.forEach(p => {
  container.innerHTML += `
    <div class="project-card">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <a href="${p.link}" target="_blank" class="btn">View</a>
    </div>
  `;
});
