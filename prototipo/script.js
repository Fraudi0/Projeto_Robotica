const toastStack = document.getElementById("toastStack");
const authGate = document.getElementById("authGate");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const btnLogout = document.getElementById("btnLogout");
const sessionMeta = document.getElementById("sessionMeta");
const metricMembers = document.getElementById("metricMembers");
const metricTournaments = document.getElementById("metricTournaments");
const metricProfile = document.getElementById("metricProfile");
const navItems = [...document.querySelectorAll(".nav-item")];

const membersFilterForm = document.getElementById("membersFilterForm");
const memberCreateForm = document.getElementById("memberCreateForm");
const membersTableBody = document.getElementById("membersTableBody");
const tournamentsTableBody = document.getElementById("tournamentsTableBody");
const membersRoleHint = document.getElementById("membersRoleHint");
const membersNavBtn = document.querySelector('[data-view="members"]');
const participationAdminBlock = document.getElementById("participationAdminBlock");
const participationForm = document.getElementById("participationForm");
const participationTournamentId = document.getElementById("participationTournamentId");
const participationMemberId = document.getElementById("participationMemberId");
const participationRole = document.getElementById("participationRole");
const queryByTournamentForm = document.getElementById("queryByTournamentForm");
const queryByMemberForm = document.getElementById("queryByMemberForm");
const queryTournamentId = document.getElementById("queryTournamentId");
const queryMemberId = document.getElementById("queryMemberId");
const participantsByTournamentBody = document.getElementById("participantsByTournamentBody");
const tournamentsByMemberBody = document.getElementById("tournamentsByMemberBody");

let currentSession = null;

const localDb = {
  users: [
    { id: "u-admin", email: "admin@robotica.local", password: "12345678", profile: "ADMIN", memberId: null },
    { id: "u-member", email: "membro@robotica.local", password: "12345678", profile: "MEMBER", memberId: "m1" },
    { id: "u-viewer", email: "viewer@robotica.local", password: "12345678", profile: "VIEWER", memberId: null }
  ],
  members: [
    { id: "m1", fullName: "Ana Paula Nunes", registration: "20261001", email: "ana@robotica.local", roleInTeam: "Software", course: "Engenharia de Computação", status: "ACTIVE" },
    { id: "m2", fullName: "Bruno Lima", registration: "20261002", email: "bruno@robotica.local", roleInTeam: "Eletrônica", course: "Engenharia Elétrica", status: "ACTIVE" },
    { id: "m3", fullName: "Carla Souza", registration: "20251009", email: "carla@robotica.local", roleInTeam: "Mecânica", course: "Engenharia Mecânica", status: "INACTIVE" }
  ],
  tournaments: [
    { id: "t1", name: "Robo Challenge Mogi", category: "Linha", status: "ACTIVE", eventDate: "2026-05-20" },
    { id: "t2", name: "Copa Universitária Estadual", category: "Resgate", status: "ACTIVE", eventDate: "2026-08-11" },
    { id: "t3", name: "Etapa Interna Semestral", category: "Protótipo", status: "INACTIVE", eventDate: "2026-03-15" }
  ],
  participations: [
    { id: "p1", tournamentId: "t1", memberId: "m1", eventRole: "Programadora" },
    { id: "p2", tournamentId: "t2", memberId: "m2", eventRole: "Eletrônica" }
  ]
};

function makeCorrelationId() {
  return `corr-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function apiError(code, message, details) {
  return { code, message, details };
}

function showToast(type, title, message, delay = 2200) {
  const toast = document.createElement("article");
  toast.className = `toast ${type}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<strong>${title}</strong><span>${message}</span>`;
  toastStack.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(16px)";
    setTimeout(() => toast.remove(), 220);
  }, delay);
}

function withLatency(result, fail) {
  const correlationId = makeCorrelationId();
  console.info(JSON.stringify({ level: "INFO", correlationId, message: "local-api-call" }));
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        console.error(JSON.stringify({ level: "ERROR", correlationId, errorCode: fail.code, message: fail.message }));
        reject(fail);
        return;
      }
      resolve(result);
    }, 180);
  });
}

const localApi = {
  async login(email, password) {
    const user = localDb.users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return withLatency(null, apiError("AUTH_INVALID_CREDENTIALS", "Credenciais inválidas.", ["email/password"]));
    }
    return withLatency({ accessToken: `token-${user.id}`, profile: user.profile, userId: user.id, memberId: user.memberId });
  },

  async listMembers(filters) {
    let items = [...localDb.members];
    if (filters.name) items = items.filter((m) => m.fullName.toLowerCase().includes(filters.name.toLowerCase()));
    if (filters.registration) items = items.filter((m) => m.registration.includes(filters.registration));
    if (filters.roleInTeam) items = items.filter((m) => m.roleInTeam.toLowerCase().includes(filters.roleInTeam.toLowerCase()));
    if (filters.course) items = items.filter((m) => m.course.toLowerCase().includes(filters.course.toLowerCase()));
    if (filters.status) items = items.filter((m) => m.status === filters.status);
    return withLatency({ items, total: items.length });
  },

  async createMember(payload, profile) {
    if (profile !== "ADMIN") {
      return withLatency(null, apiError("AUTH_FORBIDDEN", "Sem permissão para cadastro.", ["profile"]));
    }
    const registrationExists = localDb.members.some((m) => m.registration === payload.registration);
    if (registrationExists) {
      return withLatency(null, apiError("MEMBER_DUPLICATE_REGISTRATION", "Matrícula já existente.", [payload.registration]));
    }
    const newMember = {
      id: `m${localDb.members.length + 1}`,
      fullName: payload.fullName.trim(),
      registration: payload.registration.trim(),
      email: payload.email.trim(),
      roleInTeam: payload.roleInTeam.trim(),
      course: payload.course.trim(),
      status: "ACTIVE"
    };
    localDb.members.push(newMember);
    return withLatency(newMember);
  },

  async updateMember(memberId, payload, session) {
    const member = localDb.members.find((m) => m.id === memberId);
    if (!member) {
      return withLatency(null, apiError("MEMBER_NOT_FOUND", "Membro não encontrado.", [memberId]));
    }
    const isAdmin = session.profile === "ADMIN";
    const isSelf = session.profile === "MEMBER" && session.memberId === memberId;
    if (!isAdmin && !isSelf) {
      return withLatency(null, apiError("AUTH_FORBIDDEN", "Sem permissão para atualizar este membro.", [session.profile]));
    }
    member.fullName = payload.fullName?.trim() || member.fullName;
    member.roleInTeam = payload.roleInTeam?.trim() || member.roleInTeam;
    member.course = payload.course?.trim() || member.course;
    return withLatency(member);
  },

  async inactivateMember(memberId, session) {
    if (session.profile !== "ADMIN") {
      return withLatency(null, apiError("AUTH_FORBIDDEN", "Apenas ADMIN pode inativar membro.", [session.profile]));
    }
    const member = localDb.members.find((m) => m.id === memberId);
    if (!member) {
      return withLatency(null, apiError("MEMBER_NOT_FOUND", "Membro não encontrado.", [memberId]));
    }
    if (member.status === "INACTIVE") {
      return withLatency(null, apiError("VALIDATION_ERROR", "Membro ja esta inativo.", [memberId]));
    }
    member.status = "INACTIVE";
    return withLatency({ status: "OK", message: "Membro inativado." });
  },

  async reactivateMember(memberId, session) {
    if (session.profile !== "ADMIN") {
      return withLatency(null, apiError("AUTH_FORBIDDEN", "Apenas ADMIN pode reativar membro.", [session.profile]));
    }
    const member = localDb.members.find((m) => m.id === memberId);
    if (!member) {
      return withLatency(null, apiError("MEMBER_NOT_FOUND", "Membro não encontrado.", [memberId]));
    }
    if (member.status === "ACTIVE") {
      return withLatency(null, apiError("VALIDATION_ERROR", "Membro ja esta ativo.", [memberId]));
    }
    member.status = "ACTIVE";
    return withLatency({ status: "OK", message: "Membro reativado." });
  },

  async listTournaments() {
    return withLatency({ items: localDb.tournaments, total: localDb.tournaments.length });
  },

  async createParticipation(payload, session) {
    if (session.profile !== "ADMIN") {
      return withLatency(null, apiError("AUTH_FORBIDDEN", "Apenas ADMIN pode vincular participante.", [session.profile]));
    }
    const member = localDb.members.find((m) => m.id === payload.memberId);
    const tournament = localDb.tournaments.find((t) => t.id === payload.tournamentId);
    if (!member || !tournament) {
      return withLatency(null, apiError("VALIDATION_ERROR", "Membro ou torneio invalido.", [payload.memberId, payload.tournamentId]));
    }
    if (member.status !== "ACTIVE" || tournament.status !== "ACTIVE") {
      return withLatency(null, apiError("VALIDATION_ERROR", "Somente membro e torneio ativos podem ser vinculados.", [member.status, tournament.status]));
    }
    const exists = localDb.participations.some(
      (p) => p.memberId === payload.memberId && p.tournamentId === payload.tournamentId
    );
    if (exists) {
      return withLatency(null, apiError("PARTICIPATION_ALREADY_EXISTS", "Participação duplicada.", [payload.memberId, payload.tournamentId]));
    }
    const participation = {
      id: `p${localDb.participations.length + 1}`,
      tournamentId: payload.tournamentId,
      memberId: payload.memberId,
      eventRole: payload.eventRole.trim()
    };
    localDb.participations.push(participation);
    return withLatency(participation);
  },

  async listMembersByTournament(tournamentId) {
    const items = localDb.participations
      .filter((p) => p.tournamentId === tournamentId)
      .map((p) => {
        const member = localDb.members.find((m) => m.id === p.memberId);
        return { fullName: member?.fullName || "Não encontrado", eventRole: p.eventRole };
      });
    return withLatency({ items, total: items.length });
  },

  async listTournamentsByMember(memberId) {
    const items = localDb.participations
      .filter((p) => p.memberId === memberId)
      .map((p) => localDb.tournaments.find((t) => t.id === p.tournamentId))
      .filter(Boolean);
    return withLatency({ items, total: items.length });
  }
};

function renderMembers(items) {
  membersTableBody.innerHTML = "";
  const isAdmin = currentSession?.profile === "ADMIN";
  const isMember = currentSession?.profile === "MEMBER";

  for (const item of items) {
    const row = document.createElement("tr");
    let actions = "-";
    if (isAdmin || (isMember && currentSession.memberId === item.id)) {
      actions = `<div class="action-row"><button class="btn btn-ghost" type="button" data-action="edit-member" data-member-id="${item.id}">Atualizar</button>`;
      if (isAdmin) {
        if (item.status === "ACTIVE") {
          actions += `<button class="btn btn-danger" type="button" data-action="inactivate-member" data-member-id="${item.id}">Inativar</button>`;
        } else {
          actions += `<button class="btn btn-ghost" type="button" data-action="reactivate-member" data-member-id="${item.id}">Reativar</button>`;
        }
      }
      actions += "</div>";
    }

    row.innerHTML = `<td>${item.fullName}</td><td class="mono">${item.registration}</td><td>${item.roleInTeam}</td><td><span class="badge ${item.status === "ACTIVE" ? "badge-ongoing" : "badge-inactive"}">${item.status}</span></td><td>${actions}</td>`;
    membersTableBody.appendChild(row);
  }
}

function renderTournaments(items) {
  tournamentsTableBody.innerHTML = "";
  for (const item of items) {
    const participantsCount = localDb.participations.filter((p) => p.tournamentId === item.id).length;
    const row = document.createElement("tr");
    row.innerHTML = `<td>${item.name}</td><td>${item.category}</td><td><span class="badge ${item.status === "ACTIVE" ? "badge-ongoing" : "badge-inactive"}">${item.status}</span></td><td class="mono">${item.eventDate}</td><td class="mono">${participantsCount}</td>`;
    tournamentsTableBody.appendChild(row);
  }
}

function renderParticipantsByTournament(items) {
  participantsByTournamentBody.innerHTML = "";
  if (!items.length) {
    participantsByTournamentBody.innerHTML = '<tr><td colspan="2" class="caption">Nenhum participante encontrado.</td></tr>';
    return;
  }
  for (const item of items) {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${item.fullName}</td><td>${item.eventRole}</td>`;
    participantsByTournamentBody.appendChild(row);
  }
}

function renderTournamentsByMember(items) {
  tournamentsByMemberBody.innerHTML = "";
  if (!items.length) {
    tournamentsByMemberBody.innerHTML = '<tr><td colspan="3" class="caption">Nenhum torneio encontrado para o membro.</td></tr>';
    return;
  }
  for (const item of items) {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${item.name}</td><td>${item.category}</td><td class="mono">${item.eventDate}</td>`;
    tournamentsByMemberBody.appendChild(row);
  }
}

function rebuildCrossQueryOptions() {
  const tournamentOptions = localDb.tournaments
    .map((t) => `<option value="${t.id}">${t.name} (${t.status})</option>`)
    .join("");
  const memberOptions = localDb.members
    .map((m) => `<option value="${m.id}">${m.fullName} - ${m.registration} (${m.status})</option>`)
    .join("");

  participationTournamentId.innerHTML = tournamentOptions;
  queryTournamentId.innerHTML = tournamentOptions;
  participationMemberId.innerHTML = memberOptions;
  queryMemberId.innerHTML = memberOptions;
}

function applyRoleGuards() {
  if (!currentSession) return;
  const isAdmin = currentSession.profile === "ADMIN";
  memberCreateForm.classList.toggle("is-hidden", !isAdmin);
  participationAdminBlock.classList.toggle("is-hidden", !isAdmin);

  if (currentSession.profile === "MEMBER") {
    membersRoleHint.textContent = "Perfil MEMBER: leitura geral e edição apenas do próprio cadastro na implementação backend.";
    membersNavBtn.removeAttribute("disabled");
  } else if (currentSession.profile === "VIEWER") {
    membersRoleHint.textContent = "Perfil VIEWER: apenas consulta de torneios. Gestão de membros bloqueada.";
    membersNavBtn.setAttribute("disabled", "disabled");
  } else {
    membersRoleHint.textContent = "Perfil ADMIN: acesso completo para operações de membros.";
    membersNavBtn.removeAttribute("disabled");
  }
}

function setActiveView(view) {
  const blocks = [...document.querySelectorAll(".view-block")];
  for (const block of blocks) {
    block.classList.toggle("is-hidden", block.id !== `view-${view}`);
  }
  for (const item of navItems) {
    item.classList.toggle("active", item.dataset.view === view);
  }
}

async function refreshDashboard() {
  const members = await localApi.listMembers({});
  const tournaments = await localApi.listTournaments();
  metricMembers.textContent = String(members.total);
  metricTournaments.textContent = String(tournaments.items.filter((t) => t.status === "ACTIVE").length);
  metricProfile.textContent = currentSession.profile;
}

async function refreshMembers(filters = {}) {
  const result = await localApi.listMembers(filters);
  renderMembers(result.items);
}

async function refreshTournaments() {
  const result = await localApi.listTournaments();
  renderTournaments(result.items);
  rebuildCrossQueryOptions();
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  const password = document.getElementById("passwordInput").value.trim();
  try {
    currentSession = await localApi.login(email, password);
    authGate.classList.add("is-hidden");
    appShell.classList.remove("is-hidden");
    sessionMeta.textContent = `Perfil: ${currentSession.profile} | Stack: Local`;
    applyRoleGuards();
    await refreshDashboard();
    await refreshMembers();
    await refreshTournaments();
    showToast("success", "Acesso autorizado", `Sessão iniciada para ${currentSession.profile}.`);
  } catch (error) {
    showToast("error", error.code || "Erro", error.message || "Falha de autenticação.");
  }
});

btnLogout.addEventListener("click", () => {
  currentSession = null;
  appShell.classList.add("is-hidden");
  authGate.classList.remove("is-hidden");
  setActiveView("dashboard");
  showToast("warning", "Sessão encerrada", "Você saiu do ambiente local.");
});

for (const item of navItems) {
  item.addEventListener("click", () => {
    if (item.hasAttribute("disabled")) {
      showToast("warning", "Acesso negado", "Perfil atual não pode abrir Gestão de membros.");
      return;
    }
    setActiveView(item.dataset.view);
  });
}

membersFilterForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const filters = {
    name: document.getElementById("filterName").value.trim(),
    registration: document.getElementById("filterRegistration").value.trim(),
    roleInTeam: document.getElementById("filterRole").value.trim(),
    course: document.getElementById("filterCourse").value.trim(),
    status: document.getElementById("filterStatus").value.trim()
  };
  await refreshMembers(filters);
  showToast("success", "Filtros aplicados", "Consulta de membros atualizada.", 1600);
});

memberCreateForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    fullName: document.getElementById("newMemberName").value,
    registration: document.getElementById("newMemberRegistration").value,
    email: document.getElementById("newMemberEmail").value,
    roleInTeam: document.getElementById("newMemberRole").value,
    course: document.getElementById("newMemberCourse").value
  };

  try {
    await localApi.createMember(payload, currentSession.profile);
    memberCreateForm.reset();
    await refreshMembers();
    await refreshDashboard();
    showToast("success", "Membro cadastrado", "Registro criado no mock local.");
  } catch (error) {
    showToast("error", error.code || "Erro", error.message || "Falha ao cadastrar membro.");
  }
});

membersTableBody.addEventListener("click", async (event) => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const memberId = btn.dataset.memberId;
  const action = btn.dataset.action;

  try {
    if (action === "edit-member") {
      const baseMember = localDb.members.find((m) => m.id === memberId);
      const fullName = window.prompt("Novo nome", baseMember?.fullName || "");
      if (!fullName) return;
      const roleInTeam = window.prompt("Nova função", baseMember?.roleInTeam || "") || baseMember?.roleInTeam;
      const course = window.prompt("Novo curso", baseMember?.course || "") || baseMember?.course;
      await localApi.updateMember(memberId, { fullName, roleInTeam, course }, currentSession);
      showToast("success", "Membro atualizado", "Alterações aplicadas no mock local.");
    }

    if (action === "inactivate-member") {
      if (!window.confirm("Confirmar inativação do membro?")) return;
      await localApi.inactivateMember(memberId, currentSession);
      showToast("warning", "Membro inativado", "Status alterado para INACTIVE.");
    }

    if (action === "reactivate-member") {
      await localApi.reactivateMember(memberId, currentSession);
      showToast("success", "Membro reativado", "Status alterado para ACTIVE.");
    }

    await refreshMembers();
    await refreshTournaments();
    await refreshDashboard();
  } catch (error) {
    showToast("error", error.code || "Erro", error.message || "Falha na operacao.");
  }
});

participationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await localApi.createParticipation(
      {
        tournamentId: participationTournamentId.value,
        memberId: participationMemberId.value,
        eventRole: participationRole.value
      },
      currentSession
    );
    participationForm.reset();
    await refreshTournaments();
    showToast("success", "Vínculo criado", "Participação adicionada ao torneio.");
  } catch (error) {
    showToast("error", error.code || "Erro", error.message || "Falha ao criar vínculo.");
  }
});

queryByTournamentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const result = await localApi.listMembersByTournament(queryTournamentId.value);
  renderParticipantsByTournament(result.items);
});

queryByMemberForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const result = await localApi.listTournamentsByMember(queryMemberId.value);
  renderTournamentsByMember(result.items);
});
