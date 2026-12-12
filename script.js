    const team = [
      { name:"Mira Shah", role:"Product Designer", init:"MS", posts:124, projects:18, followers:"4.2k" },
      { name:"Dev Patel", role:"Full Stack Dev", init:"DP", posts:89, projects:25, followers:"3.1k" },
      { name:"Elena Rossi", role:"Data Scientist", init:"ER", posts:203, projects:11, followers:"6.8k" },
      { name:"Tom Becker", role:"DevOps Engineer", init:"TB", posts:57, projects:9, followers:"1.9k" },
    ];
    const grid = document.getElementById("grid");
    grid.innerHTML = team.map((m, i) => `
      <article class="card" style="--d:${i*0.12}s">
        <div class="cover"></div>
        <div class="avatar">${m.init}</div>
        <div class="info">
          <div class="name">${m.name}</div>
          <div class="role">${m.role}</div>
          <div class="stats">
            <div><b>${m.posts}</b><small>Posts</small></div>
            <div><b>${m.projects}</b><small>Projects</small></div>
            <div><b>${m.followers}</b><small>Followers</small></div>
          </div>
          <button class="btn follow">Follow</button>
        </div>
      </article>`).join("");

    grid.addEventListener("click", e => {
      const b = e.target.closest(".follow");
      if (!b) return;
      const on = b.classList.toggle("on");
      b.textContent = on ? "Following ✓" : "Follow";
      b.classList.toggle("btn", true);
      if (on) b.style.background = "linear-gradient(135deg,var(--a),var(--b))";
      else b.style.background = "";
    });
  
