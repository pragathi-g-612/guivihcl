/* ===============================
   CHATBOT (offline, about Pragathi)
   =============================== */
(() => {
  const chatbot = document.getElementById("chatbot");
  const toggle = document.getElementById("chatToggle");
  const closeBtn = document.getElementById("chatClose");
  const clearBtn = document.getElementById("chatClear");
  const chatBody = document.getElementById("chatBody");
  const chatForm = document.getElementById("chatForm");
  const chatText = document.getElementById("chatText");
  const chips = document.querySelectorAll(".qchip");

  // ====== Your portfolio knowledge base (edit anytime)
  const profile = {
    name: "Pragathi G",
    role: "ML Enthusiast",
    degree: "B.E Computer Science and Engineering",
    college: "Government College of Engineering",
    duration: "2022–2026",
    cgpa: "8.6",
    email: "pragathig612@gmail.com",
    linkedin: "https://www.linkedin.com/in/pragathi-g-6050a2281",
    github: "https://github.com/pragathi-g-612",
    summary:
      "I’m a motivated CSE student with strong interest in technology and continuous learning. I enjoy solving problems logically, building clean UI, and working on ML/NLP projects. As a fresher, I’m eager to gain practical experience and contribute effectively.",
    technicalSkills: ["HTML", "CSS", "JavaScript", "C", "C++", "Java", "DBMS"],
    softSkills: [
      "Self-Motivated",
      "Punctual",
      "Dedication & Adaptability",
      "Time Management",
    ],
    projects: [
      {
        title:
          "Main Project: Intelligent system for early detection of Autism spectrum",
        desc: "Helps early identification of ASD using behavioral signals like eye gaze, facial expressions, attention patterns, and responses to images/videos. ML/DL models analyze data to support early screening.",
      },
      {
        title: "Mini Project: Fake news detection system",
        desc: "Uses Machine Learning + NLP to analyze text patterns, keywords, and writing style to classify news as real or fake.",
      },
      {
        title: "Web Development internship at Emglitz Technologies",
        desc: "Built a responsive, visually engaging portfolio website during internship.",
      },
      {
        title:
          "Codsoft internship: Online Calculator + Watch Shop Landing Page",
        desc: "Built an online calculator and a watch shop landing page with responsive, user-friendly design.",
      },
      {
        title: "Student Management System using DBMS",
        desc: "DBMS-based system for managing student records and basic operations.",
      },
    ],
    certifications: [
      "Web Development fundamentals — IBM",
      "Cloud Data Security — Infosys",
      "Core Employability Skills — November 2023",
      "Paper presentation: 5G Networks and their impacts — Government College of Engineering, Erode",
      "Workshop: life changing skills — Government College of Engineering, Salem",
    ],
  };

  // ====== helpers
  const escapeHTML = (s) =>
    s.replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[c])
    );

  const addBubble = (text, who = "bot") => {
    const div = document.createElement("div");
    div.className = `chat-bubble ${who}`;
    div.innerHTML = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const formatList = (arr) => {
    return `<ul style="margin:6px 0 0 18px; display:grid; gap:6px;">
        ${arr.map((x) => `<li>${escapeHTML(x)}</li>`).join("")}
      </ul>`;
  };

  // ====== intent matching (simple + fast)
  const normalize = (t) => t.toLowerCase().replace(/\s+/g, " ").trim();

  const answer = (qRaw) => {
    const q = normalize(qRaw);

    // greetings
    if (
      /(^|\b)(hi|hello|hey|hai|good (morning|afternoon|evening))(\b|$)/.test(q)
    ) {
      return `Hi! I’m <b>${profile.name}</b> 🕸️ Ask me about my <b>skills</b>, <b>projects</b>, <b>certifications</b>, or <b>contact</b>.`;
    }

    // about
    if (
      q.includes("about") ||
      q.includes("who are you") ||
      q.includes("tell me about") ||
      q.includes("introduce")
    ) {
      return `
          <b>${profile.name}</b> • ${escapeHTML(profile.role)}<br/>
          ${escapeHTML(profile.summary)}<br/><br/>
          <b>Education:</b> ${escapeHTML(profile.degree)}<br/>
          <b>College:</b> ${escapeHTML(profile.college)}<br/>
          <b>Duration:</b> ${escapeHTML(
            profile.duration
          )} • <b>CGPA:</b> ${escapeHTML(profile.cgpa)}
        `;
    }

    // education
    if (
      q.includes("college") ||
      q.includes("education") ||
      q.includes("degree") ||
      q.includes("cgpa") ||
      q.includes("duration")
    ) {
      return `
          <b>Education Details</b><br/>
          • Degree: ${escapeHTML(profile.degree)}<br/>
          • College: ${escapeHTML(profile.college)}<br/>
          • Duration: ${escapeHTML(profile.duration)}<br/>
          • CGPA: ${escapeHTML(profile.cgpa)}
        `;
    }

    // skills
    if (
      q.includes("skill") ||
      q.includes("tech") ||
      q.includes("technical") ||
      q.includes("soft")
    ) {
      const tech = profile.technicalSkills.join(", ");
      const soft = profile.softSkills.join(", ");
      return `
          <b>Technical Skills:</b> ${escapeHTML(tech)}<br/>
          <b>Soft Skills:</b> ${escapeHTML(soft)}
        `;
    }

    // projects
    if (
      q.includes("project") ||
      q.includes("internship") ||
      q.includes("built") ||
      q.includes("work")
    ) {
      const cards = profile.projects
        .map(
          (p) => `
            <div style="margin-top:10px; padding:10px 12px; border-radius:16px; border:1px solid rgba(0,170,255,.16); background:rgba(0,170,255,.06)">
              <b>${escapeHTML(p.title)}</b><br/>
              <span style="opacity:.92">${escapeHTML(p.desc)}</span>
            </div>
          `
        )
        .join("");
      return `<b>Projects by ${escapeHTML(profile.name)}</b>${cards}`;
    }

    // certifications
    if (
      q.includes("cert") ||
      q.includes("certificate") ||
      q.includes("workshop") ||
      q.includes("paper")
    ) {
      return `<b>Certifications & Achievements</b>${formatList(
        profile.certifications
      )}`;
    }

    // contact
    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("mail") ||
      q.includes("linkedin") ||
      q.includes("github")
    ) {
      return `
          <b>Contact</b><br/>
          • Email: <a href="mailto:${escapeHTML(
            profile.email
          )}" style="color:#dce7ff; font-weight:800;">${escapeHTML(
        profile.email
      )}</a><br/>
          • LinkedIn: <a href="${escapeHTML(
            profile.linkedin
          )}" target="_blank" rel="noopener" style="color:#dce7ff; font-weight:800;">Open</a><br/>
          • GitHub: <a href="${escapeHTML(
            profile.github
          )}" target="_blank" rel="noopener" style="color:#dce7ff; font-weight:800;">Open</a>
        `;
    }

    // default
    return `
        I can answer questions about <b>Pragathi</b> like:<br/>
        • Skills (technical/soft)<br/>
        • Projects & internships<br/>
        • Certifications<br/>
        • Education & CGPA<br/>
        • Contact details<br/><br/>
        Try asking: <b>"Show your projects"</b> or <b>"How can I contact you?"</b>
      `;
  };

  // ====== open/close
  const openChat = () => {
    chatbot.classList.add("open");
    if (!chatBody.dataset.welcomed) {
      addBubble(
        `Hi! I’m <b>${escapeHTML(
          profile.name
        )}</b> 🕷️ Ask me anything about my portfolio.`,
        "bot"
      );
      chatBody.dataset.welcomed = "1";
    }
    setTimeout(() => chatText.focus(), 150);
  };

  const closeChat = () => chatbot.classList.remove("open");

  toggle.addEventListener("click", () => {
    chatbot.classList.contains("open") ? closeChat() : openChat();
  });

  closeBtn.addEventListener("click", closeChat);

  clearBtn.addEventListener("click", () => {
    chatBody.innerHTML = "";
    delete chatBody.dataset.welcomed;
    openChat();
  });

  // chips
  chips.forEach((c) => {
    c.addEventListener("click", () => {
      const q = c.getAttribute("data-q") || "";
      addBubble(escapeHTML(q), "user");
      addBubble(answer(q), "bot");
      openChat();
    });
  });

  // submit
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatText.value.trim();
    if (!text) return;
    addBubble(escapeHTML(text), "user");
    addBubble(answer(text), "bot");
    chatText.value = "";
  });

  // ESC to close
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeChat();
  });
})();
