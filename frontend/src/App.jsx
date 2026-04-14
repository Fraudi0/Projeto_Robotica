import { useMemo, useState } from "react";
import "./App.css";

const MODALITIES = [
  "Combate: Antweight - 454g / 1lb",
  "Combate: Beetleweight - 1,36kg / 3lb",
  "Sumô: Auto 500G",
  "Sumô: RC 500g"
];

const USERS = [
  { id: "u-admin", email: "admin@robotica.local", password: "12345678", profile: "ADMIN", memberId: null },
  { id: "u-member", email: "membro@robotica.local", password: "12345678", profile: "MEMBER", memberId: "m1" },
  { id: "u-viewer", email: "viewer@robotica.local", password: "12345678", profile: "VIEWER", memberId: null }
];

const INITIAL_MEMBERS = [
  { id: "m1", fullName: "Ana Paula Nunes", registration: "20261001", roleInTeam: "Software", course: "Engenharia de Computação", status: "ACTIVE" },
  { id: "m2", fullName: "Bruno Lima", registration: "20261002", roleInTeam: "Eletrônica", course: "Engenharia Elétrica", status: "ACTIVE" },
  { id: "m3", fullName: "Carla Souza", registration: "20251009", roleInTeam: "Mecânica", course: "Engenharia Mecânica", status: "INACTIVE" }
];

const INITIAL_TOURNAMENTS = [
  {
    id: "t1",
    name: "Copa Combat Alpha",
    modalities: ["Combate: Antweight - 454g / 1lb", "Combate: Beetleweight - 1,36kg / 3lb"],
    status: "ACTIVE",
    eventDate: "2026-05-20"
  },
  {
    id: "t2",
    name: "Sumô Estadual",
    modalities: ["Sumô: Auto 500G", "Sumô: RC 500g"],
    status: "ACTIVE",
    eventDate: "2026-08-11"
  },
  {
    id: "t3",
    name: "Torneio Misto Interno",
    modalities: ["Combate: Antweight - 454g / 1lb", "Sumô: Auto 500G"],
    status: "INACTIVE",
    eventDate: "2026-03-15"
  }
];

const INITIAL_TEAMS = [
  {
    id: "e1",
    name: "Equipe Alpha",
    captainMemberId: "m1",
    robots: [
      { id: "r1", name: "Ares", category: "Combate: Antweight - 454g / 1lb" },
      { id: "r2", name: "Titan", category: "Sumô: Auto 500G" }
    ],
    memberIds: ["m1", "m2"],
    status: "ACTIVE"
  }
];

const INITIAL_PARTICIPATIONS = [
  { id: "p1", tournamentId: "t1", teamId: "e1", robotId: "r1", memberId: "m1", eventRole: "Programadora" },
  { id: "p2", tournamentId: "t2", teamId: "e1", robotId: "r2", memberId: "m2", eventRole: "Eletrônica" }
];

function App() {
  const [session, setSession] = useState(null);
  const [view, setView] = useState("dashboard");
  const [loginEmail, setLoginEmail] = useState("admin@robotica.local");
  const [loginPassword, setLoginPassword] = useState("12345678");
  const [errorMessage, setErrorMessage] = useState("");

  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [tournaments, setTournaments] = useState(INITIAL_TOURNAMENTS);
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [participations, setParticipations] = useState(INITIAL_PARTICIPATIONS);

  const [filters, setFilters] = useState({ name: "", registration: "", roleInTeam: "", course: "", status: "" });
  const [newMember, setNewMember] = useState({ fullName: "", registration: "", roleInTeam: "", course: "" });

  const [newTeam, setNewTeam] = useState({
    name: "",
    captainMemberId: INITIAL_MEMBERS[0].id
  });
  const [teamConfig, setTeamConfig] = useState({
    teamId: INITIAL_TEAMS[0].id,
    memberId: INITIAL_MEMBERS[0].id
  });
  const [teamRobotForm, setTeamRobotForm] = useState({
    robotName: "",
    category: MODALITIES[0]
  });
  const [newTournament, setNewTournament] = useState({
    name: "",
    modalities: [MODALITIES[0]],
    eventDate: "",
    status: "ACTIVE"
  });

  const [participationForm, setParticipationForm] = useState({
    tournamentId: INITIAL_TOURNAMENTS[0].id,
    teamId: INITIAL_TEAMS[0].id,
    robotId: INITIAL_TEAMS[0].robots[0].id,
    memberId: INITIAL_MEMBERS[0].id,
    eventRole: ""
  });
  const [queryTournamentId, setQueryTournamentId] = useState(INITIAL_TOURNAMENTS[0].id);
  const [queryMemberId, setQueryMemberId] = useState(INITIAL_MEMBERS[0].id);

  const activeMembers = useMemo(() => members.filter((m) => m.status === "ACTIVE"), [members]);

  const captainByTeamId = useMemo(() => {
    const map = new Map();
    teams.forEach((team) => {
      const captain = members.find((m) => m.id === team.captainMemberId);
      map.set(team.id, captain?.fullName || "Não encontrado");
    });
    return map;
  }, [teams, members]);

  const teamsByMemberId = useMemo(() => {
    const map = new Map();
    teams.forEach((team) => {
      team.memberIds.forEach((memberId) => map.set(memberId, team));
    });
    return map;
  }, [teams]);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (filters.name && !m.fullName.toLowerCase().includes(filters.name.toLowerCase())) return false;
      if (filters.registration && !m.registration.includes(filters.registration)) return false;
      if (filters.roleInTeam && !m.roleInTeam.toLowerCase().includes(filters.roleInTeam.toLowerCase())) return false;
      if (filters.course && !m.course.toLowerCase().includes(filters.course.toLowerCase())) return false;
      if (filters.status && m.status !== filters.status) return false;
      return true;
    });
  }, [members, filters]);

  const membersByTournament = useMemo(() => {
    return participations
      .filter((p) => p.tournamentId === queryTournamentId)
      .map((p) => {
        const member = members.find((m) => m.id === p.memberId);
        const team = teamsByMemberId.get(p.memberId);
        return {
          id: p.id,
          fullName: member?.fullName || "Não encontrado",
          eventRole: p.eventRole,
          teamName: team?.name || "Sem equipe"
        };
      });
  }, [participations, queryTournamentId, members, teamsByMemberId]);

  const tournamentsByMember = useMemo(() => {
    return participations
      .filter((p) => p.memberId === queryMemberId)
      .map((p) => {
        const tournament = tournaments.find((t) => t.id === p.tournamentId);
        if (!tournament) return null;
        const team = teamsByMemberId.get(p.memberId);
        return { ...tournament, teamName: team?.name || "Sem equipe" };
      })
      .filter(Boolean);
  }, [participations, queryMemberId, tournaments, teamsByMemberId]);

  const teamsForCurrentSession = useMemo(() => {
    if (!session) return [];
    if (session.profile === "ADMIN") return teams;
    if (session.profile === "MEMBER") return teams.filter((team) => team.captainMemberId === session.memberId);
    return [];
  }, [session, teams]);

  const selectedTeam = useMemo(
    () => teams.find((team) => team.id === teamConfig.teamId) || null,
    [teams, teamConfig.teamId]
  );

  const selectedTeamMembers = useMemo(() => {
    if (!selectedTeam) return [];
    return selectedTeam.memberIds
      .map((memberId) => members.find((m) => m.id === memberId))
      .filter(Boolean);
  }, [selectedTeam, members]);

  const selectedTeamRobots = useMemo(() => {
    if (!selectedTeam) return [];
    return selectedTeam.robots || [];
  }, [selectedTeam]);

  const managedMemberIds = useMemo(() => {
    if (!session) return new Set();
    if (session.profile === "ADMIN") return new Set(members.map((m) => m.id));
    const ids = new Set();
    teamsForCurrentSession.forEach((team) => {
      team.memberIds.forEach((memberId) => ids.add(memberId));
    });
    return ids;
  }, [session, members, teamsForCurrentSession]);

  const visibleMembers = useMemo(() => {
    if (session?.profile === "ADMIN") return filteredMembers;
    if (session?.profile === "MEMBER") return filteredMembers.filter((m) => managedMemberIds.has(m.id));
    return [];
  }, [session, filteredMembers, managedMemberIds]);

  const participationTeams = useMemo(() => {
    if (!session) return [];
    if (session.profile === "ADMIN") return teams;
    if (session.profile === "MEMBER") return teamsForCurrentSession;
    return [];
  }, [session, teams, teamsForCurrentSession]);

  const selectedParticipationTeam = useMemo(
    () => teams.find((team) => team.id === participationForm.teamId) || null,
    [teams, participationForm.teamId]
  );

  const participationMembers = useMemo(() => {
    if (!selectedParticipationTeam) return [];
    return selectedParticipationTeam.memberIds
      .map((memberId) => members.find((m) => m.id === memberId))
      .filter((m) => m && m.status === "ACTIVE");
  }, [selectedParticipationTeam, members]);

  const participationRobots = useMemo(() => {
    if (!selectedParticipationTeam) return [];
    return selectedParticipationTeam.robots || [];
  }, [selectedParticipationTeam]);

  const canManageMembers = session?.profile === "ADMIN" || (session?.profile === "MEMBER" && teamsForCurrentSession.length > 0);
  const canCreateMember = session?.profile === "ADMIN";
  const canCreateParticipation = session?.profile === "ADMIN" || (session?.profile === "MEMBER" && teamsForCurrentSession.length > 0);
  const canCreateTournament = session?.profile === "ADMIN";
  const canCreateTeam = session?.profile === "ADMIN";
  const canManageTeams = session?.profile === "ADMIN" || (session?.profile === "MEMBER" && teamsForCurrentSession.length > 0);

  function doLogin(event) {
    event.preventDefault();
    const found = USERS.find((u) => u.email === loginEmail.trim() && u.password === loginPassword.trim());
    if (!found) {
      setErrorMessage("AUTH_INVALID_CREDENTIALS: credenciais inválidas.");
      return;
    }
    setSession(found);
    setErrorMessage("");
  }

  function doLogout() {
    setSession(null);
    setView("dashboard");
  }

  function createMember(event) {
    event.preventDefault();
    if (!canCreateMember) return;
    if (!newMember.fullName || !newMember.registration || !newMember.roleInTeam || !newMember.course) {
      setErrorMessage("VALIDATION_ERROR: preencha todos os campos obrigatórios.");
      return;
    }
    const duplicated = members.some((m) => m.registration === newMember.registration.trim());
    if (duplicated) {
      setErrorMessage("MEMBER_DUPLICATE_REGISTRATION: matrícula já existente.");
      return;
    }
    const id = `m${members.length + 1}`;
    setMembers((prev) => [
      ...prev,
      {
        id,
        fullName: newMember.fullName.trim(),
        registration: newMember.registration.trim(),
        roleInTeam: newMember.roleInTeam.trim(),
        course: newMember.course.trim(),
        status: "ACTIVE"
      }
    ]);
    setNewMember({ fullName: "", registration: "", roleInTeam: "", course: "" });
    setErrorMessage("");
  }

  function createTeam(event) {
    event.preventDefault();
    if (!canCreateTeam) return;

    const teamName = newTeam.name.trim();
    const captainMemberId = newTeam.captainMemberId;
    const captain = members.find((m) => m.id === captainMemberId);
    if (!teamName || !captain) {
      setErrorMessage("VALIDATION_ERROR: informe nome da equipe e capitão válido.");
      return;
    }
    if (captain.status !== "ACTIVE") {
      setErrorMessage("VALIDATION_ERROR: capitão precisa estar ativo.");
      return;
    }
    const captainAlreadyAssigned = teams.some((team) => team.captainMemberId === captainMemberId);
    if (captainAlreadyAssigned) {
      setErrorMessage("TEAM_CAPTAIN_ALREADY_ASSIGNED: membro já é capitão de outra equipe.");
      return;
    }
    const memberAlreadyAssigned = teams.some((team) => team.memberIds.includes(captainMemberId));
    if (memberAlreadyAssigned) {
      setErrorMessage("TEAM_MEMBER_ALREADY_ASSIGNED: capitão já está vinculado a outra equipe.");
      return;
    }

    const id = `e${teams.length + 1}`;
    const createdTeam = {
      id,
      name: teamName,
      captainMemberId,
      robots: [],
      memberIds: [captainMemberId],
      status: "ACTIVE"
    };

    setTeams((prev) => [...prev, createdTeam]);
    setTeamConfig({
      teamId: id,
      memberId: activeMembers[0]?.id || captainMemberId
    });
    setTeamRobotForm({ robotName: "", category: MODALITIES[0] });
    setNewTeam((prev) => ({ ...prev, name: "" }));
    setErrorMessage("");
  }

  function createTournament(event) {
    event.preventDefault();
    if (!canCreateTournament) return;

    if (!newTournament.name.trim() || !newTournament.eventDate || !newTournament.status || newTournament.modalities.length === 0) {
      setErrorMessage("VALIDATION_ERROR: preencha todos os campos do campeonato.");
      return;
    }

    setTournaments((prev) => [
      ...prev,
      {
        id: `t${prev.length + 1}`,
        name: newTournament.name.trim(),
        modalities: newTournament.modalities,
        eventDate: newTournament.eventDate,
        status: newTournament.status
      }
    ]);
    setNewTournament({ name: "", modalities: [MODALITIES[0]], eventDate: "", status: "ACTIVE" });
    setErrorMessage("");
  }

  function toggleTournamentModality(modality) {
    setNewTournament((prev) => {
      const exists = prev.modalities.includes(modality);
      if (exists) {
        if (prev.modalities.length === 1) return prev;
        return { ...prev, modalities: prev.modalities.filter((m) => m !== modality) };
      }
      return { ...prev, modalities: [...prev.modalities, modality] };
    });
  }

  function addRobotToTeam(event) {
    event.preventDefault();
    const team = teams.find((item) => item.id === teamConfig.teamId);
    if (!team) {
      setErrorMessage("TEAM_NOT_FOUND: equipe não encontrada.");
      return;
    }

    const isAdmin = session?.profile === "ADMIN";
    const isCaptain = session?.profile === "MEMBER" && session.memberId === team.captainMemberId;
    if (!isAdmin && !isCaptain) {
      setErrorMessage("AUTH_FORBIDDEN: apenas ADMIN ou capitão da equipe podem adicionar robô.");
      return;
    }

    if (!teamRobotForm.robotName.trim() || !teamRobotForm.category) {
      setErrorMessage("VALIDATION_ERROR: nome do robô e categoria são obrigatórios.");
      return;
    }

    const duplicatedRobotName = (team.robots || []).some(
      (robot) => robot.name.toLowerCase() === teamRobotForm.robotName.trim().toLowerCase()
    );
    if (duplicatedRobotName) {
      setErrorMessage("TEAM_ROBOT_DUPLICATE: já existe robô com este nome na equipe.");
      return;
    }

    setTeams((prev) =>
      prev.map((item) =>
        item.id === team.id
          ? {
              ...item,
              robots: [
                ...(item.robots || []),
                {
                  id: `r${(item.robots || []).length + 1}`,
                  name: teamRobotForm.robotName.trim(),
                  category: teamRobotForm.category
                }
              ]
            }
          : item
      )
    );
    setTeamRobotForm({ robotName: "", category: MODALITIES[0] });
    setErrorMessage("");
  }

  function addMemberToTeam(event) {
    event.preventDefault();
    const team = teams.find((item) => item.id === teamConfig.teamId);
    const member = members.find((item) => item.id === teamConfig.memberId);

    if (!team || !member) {
      setErrorMessage("VALIDATION_ERROR: equipe ou membro inválido.");
      return;
    }
    if (member.status !== "ACTIVE") {
      setErrorMessage("VALIDATION_ERROR: apenas membro ativo pode entrar na equipe.");
      return;
    }

    const isAdmin = session?.profile === "ADMIN";
    const isCaptain = session?.profile === "MEMBER" && session.memberId === team.captainMemberId;
    if (!isAdmin && !isCaptain) {
      setErrorMessage("AUTH_FORBIDDEN: apenas ADMIN ou capitão da equipe podem adicionar membros.");
      return;
    }

    const memberAssignedTeam = teams.find((item) => item.memberIds.includes(member.id));
    if (memberAssignedTeam && memberAssignedTeam.id !== team.id) {
      setErrorMessage("TEAM_MEMBER_ALREADY_ASSIGNED: membro já está vinculado a outra equipe.");
      return;
    }

    if (team.memberIds.includes(member.id)) {
      setErrorMessage("TEAM_MEMBER_DUPLICATE: membro já pertence à equipe selecionada.");
      return;
    }

    setTeams((prev) =>
      prev.map((item) =>
        item.id === team.id
          ? {
              ...item,
              memberIds: [...item.memberIds, member.id]
            }
          : item
      )
    );
    setErrorMessage("");
  }

  function updateMember(memberId) {
    const target = members.find((m) => m.id === memberId);
    if (!target) return;
    const isAdmin = session?.profile === "ADMIN";
    const isCaptainForMember = session?.profile === "MEMBER" && managedMemberIds.has(memberId);
    if (!isAdmin && !isCaptainForMember) {
      setErrorMessage("AUTH_FORBIDDEN: apenas ADMIN ou capitão da equipe pode atualizar este membro.");
      return;
    }
    const fullName = window.prompt("Novo nome", target.fullName);
    if (!fullName) return;
    const roleInTeam = window.prompt("Nova função", target.roleInTeam) || target.roleInTeam;
    const course = window.prompt("Novo curso", target.course) || target.course;
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, fullName: fullName.trim(), roleInTeam: roleInTeam.trim(), course: course.trim() } : m)));
    setErrorMessage("");
  }

  function inactivateMember(memberId) {
    if (session?.profile !== "ADMIN") {
      setErrorMessage("AUTH_FORBIDDEN: apenas ADMIN pode inativar membro.");
      return;
    }
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, status: "INACTIVE" } : m)));
  }

  function reactivateMember(memberId) {
    if (session?.profile !== "ADMIN") {
      setErrorMessage("AUTH_FORBIDDEN: apenas ADMIN pode reativar membro.");
      return;
    }
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, status: "ACTIVE" } : m)));
  }

  function createParticipation(event) {
    event.preventDefault();
    if (!canCreateParticipation) return;
    const tournament = tournaments.find((t) => t.id === participationForm.tournamentId);
    const team = teams.find((t) => t.id === participationForm.teamId);
    const robot = team?.robots?.find((r) => r.id === participationForm.robotId);
    const member = members.find((m) => m.id === participationForm.memberId);

    const isAdmin = session?.profile === "ADMIN";
    const isCaptain = session?.profile === "MEMBER" && team?.captainMemberId === session.memberId;
    if (!isAdmin && !isCaptain) {
      setErrorMessage("AUTH_FORBIDDEN: somente capitão da equipe correspondente ou ADMIN pode inscrever robô no campeonato.");
      return;
    }

    if (!tournament || !member || tournament.status !== "ACTIVE" || member.status !== "ACTIVE") {
      setErrorMessage("VALIDATION_ERROR: somente membro e torneio ativos podem ser vinculados.");
      return;
    }
    if (!team || !robot) {
      setErrorMessage("VALIDATION_ERROR: equipe e robô devem ser informados para a inscrição.");
      return;
    }
    if (!team.memberIds.includes(member.id)) {
      setErrorMessage("TEAM_MEMBER_SCOPE_ERROR: membro deve pertencer à equipe informada.");
      return;
    }
    if (!teamsByMemberId.get(participationForm.memberId)) {
      setErrorMessage("TEAM_REQUIRED: membro precisa estar em uma equipe para participar de campeonato.");
      return;
    }
    if (!team.robots || team.robots.length === 0) {
      setErrorMessage("TEAM_INCOMPLETE_PROFILE: equipe precisa ter pelo menos um robô cadastrado.");
      return;
    }
    if (!tournament.modalities.includes(robot.category)) {
      setErrorMessage("TEAM_CATEGORY_MISMATCH: robô inscrito precisa ter categoria compatível com ao menos uma modalidade do campeonato.");
      return;
    }
    const duplicated = participations.some(
      (p) => p.memberId === participationForm.memberId && p.tournamentId === participationForm.tournamentId
    );
    if (duplicated) {
      setErrorMessage("PARTICIPATION_ALREADY_EXISTS: vínculo duplicado.");
      return;
    }
    setParticipations((prev) => [
      ...prev,
      {
        id: `p${prev.length + 1}`,
        teamId: participationForm.teamId,
        robotId: participationForm.robotId,
        memberId: participationForm.memberId,
        tournamentId: participationForm.tournamentId,
        eventRole: participationForm.eventRole.trim() || "Sem função"
      }
    ]);
    setParticipationForm((prev) => ({ ...prev, eventRole: "" }));
    setErrorMessage("");
  }

  function onTeamSelectionChange(teamId) {
    const team = teams.find((item) => item.id === teamId);
    if (!team) return;
    setTeamConfig((prev) => ({
      ...prev,
      teamId,
      memberId: activeMembers[0]?.id || prev.memberId
    }));
    setTeamRobotForm({ robotName: "", category: MODALITIES[0] });
  }

  function onParticipationTeamChange(teamId) {
    const team = teams.find((item) => item.id === teamId);
    if (!team) return;
    const nextMemberId = team.memberIds[0] || participationForm.memberId;
    const nextRobotId = (team.robots && team.robots[0]?.id) || participationForm.robotId;
    setParticipationForm((prev) => ({
      ...prev,
      teamId,
      memberId: nextMemberId,
      robotId: nextRobotId
    }));
  }

  if (!session) {
    return (
      <section className="auth-gate">
        <article className="auth-card">
          <h1>Acesso ao MVP Local em React</h1>
          <p>Stack local: frontend React + backend local futuro + PostgreSQL local.</p>
          <form className="form-grid" onSubmit={doLogin}>
            <label>
              E-mail
              <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
            </label>
            <label>
              Senha
              <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required minLength={8} />
            </label>
            <button className="btn btn-primary" type="submit">Entrar</button>
          </form>
          <small>Perfis: admin@robotica.local, membro@robotica.local, viewer@robotica.local (senha 12345678)</small>
          {errorMessage ? <p className="error-box">{errorMessage}</p> : null}
        </article>
      </section>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Painel de Equipe de Robótica</h1>
          <p>MVP local com React e contratos prontos para backend</p>
        </div>
        <div className="topbar-meta">
          <span>Perfil: {session.profile}</span>
          <button className="btn" onClick={doLogout}>Sair</button>
        </div>
      </header>

      <nav className="nav">
        <button className={view === "dashboard" ? "nav-item active" : "nav-item"} onClick={() => setView("dashboard")}>Dashboard</button>
        <button
          className={view === "members" ? "nav-item active" : "nav-item"}
          onClick={() => setView("members")}
          disabled={!canManageMembers}
        >
          Membros
        </button>
        <button className={view === "tournaments" ? "nav-item active" : "nav-item"} onClick={() => setView("tournaments")}>Torneios
        </button>
      </nav>

      <main className="layout">
        {view === "dashboard" ? (
          <section className="metrics">
            <article className="stat-card"><h2>Total de membros</h2><p>{members.length}</p></article>
            <article className="stat-card"><h2>Torneios ativos</h2><p>{tournaments.filter((t) => t.status === "ACTIVE").length}</p></article>
            <article className="stat-card"><h2>Equipes ativas</h2><p>{teams.filter((t) => t.status === "ACTIVE").length}</p></article>
            <article className="stat-card"><h2>Perfil conectado</h2><p>{session.profile}</p></article>
          </section>
        ) : null}

        {view === "members" && canManageMembers ? (
          <section className="panel">
            <h2>Gestão de membros</h2>
            <form className="form-grid" onSubmit={(e) => e.preventDefault()}>
              <label>Nome<input value={filters.name} onChange={(e) => setFilters((p) => ({ ...p, name: e.target.value }))} /></label>
              <label>Matrícula<input value={filters.registration} onChange={(e) => setFilters((p) => ({ ...p, registration: e.target.value }))} /></label>
              <label>Função<input value={filters.roleInTeam} onChange={(e) => setFilters((p) => ({ ...p, roleInTeam: e.target.value }))} /></label>
              <label>Curso<input value={filters.course} onChange={(e) => setFilters((p) => ({ ...p, course: e.target.value }))} /></label>
              <label>Status
                <select value={filters.status} onChange={(e) => setFilters((p) => ({ ...p, status: e.target.value }))}>
                  <option value="">Todos</option><option value="ACTIVE">ACTIVE</option><option value="INACTIVE">INACTIVE</option>
                </select>
              </label>
            </form>

            {canCreateMember ? (
              <form className="form-grid" onSubmit={createMember}>
                <label>Nome completo<input value={newMember.fullName} onChange={(e) => setNewMember((p) => ({ ...p, fullName: e.target.value }))} required /></label>
                <label>Matrícula<input value={newMember.registration} onChange={(e) => setNewMember((p) => ({ ...p, registration: e.target.value }))} required /></label>
                <label>Função<input value={newMember.roleInTeam} onChange={(e) => setNewMember((p) => ({ ...p, roleInTeam: e.target.value }))} required /></label>
                <label>Curso<input value={newMember.course} onChange={(e) => setNewMember((p) => ({ ...p, course: e.target.value }))} required /></label>
                <button className="btn btn-primary" type="submit">Cadastrar membro</button>
              </form>
            ) : null}

            <div className="table-wrap">
              <table>
                <thead><tr><th>Nome</th><th>Matrícula</th><th>Função</th><th>Status</th><th>Ações</th></tr></thead>
                <tbody>
                  {visibleMembers.map((m) => {
                    const canEdit = session.profile === "ADMIN" || (session.profile === "MEMBER" && managedMemberIds.has(m.id));
                    return (
                      <tr key={m.id}>
                        <td>{m.fullName}</td>
                        <td>{m.registration}</td>
                        <td>{m.roleInTeam}</td>
                        <td>{m.status}</td>
                        <td>
                          {canEdit ? <button className="btn btn-ghost" onClick={() => updateMember(m.id)}>Atualizar</button> : null}
                          {session.profile === "ADMIN" && m.status === "ACTIVE" ? <button className="btn btn-danger" onClick={() => inactivateMember(m.id)}>Inativar</button> : null}
                          {session.profile === "ADMIN" && m.status === "INACTIVE" ? <button className="btn btn-ghost" onClick={() => reactivateMember(m.id)}>Reativar</button> : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <section className="panel-sub">
              <h3>Equipes e capitães</h3>
              <p className="hint-box">
                Regra ativa: para participar de campeonato, o membro precisa estar vinculado a uma equipe com capitão,
                e a equipe deve possuir robô compatível com ao menos uma modalidade do torneio.
              </p>

              {canCreateTeam ? (
                <form className="form-grid" onSubmit={createTeam}>
                  <label>Nome da equipe
                    <input
                      value={newTeam.name}
                      onChange={(e) => setNewTeam((prev) => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </label>
                  <label>Capitão
                    <select
                      value={newTeam.captainMemberId}
                      onChange={(e) => setNewTeam((prev) => ({ ...prev, captainMemberId: e.target.value }))}
                    >
                      {activeMembers.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
                    </select>
                  </label>
                  <button className="btn btn-primary" type="submit">Criar equipe</button>
                </form>
              ) : null}

              <div className="table-wrap">
                <table>
                  <thead><tr><th>Equipe</th><th>Capitão</th><th>Robôs</th><th>Categorias</th><th>Membros</th></tr></thead>
                  <tbody>
                    {teams.map((team) => (
                      <tr key={team.id}>
                        <td>{team.name}</td>
                        <td>{captainByTeamId.get(team.id)}</td>
                        <td>{(team.robots || []).length}</td>
                        <td>{[...new Set((team.robots || []).map((robot) => robot.category))].join(" | ") || "Não definida"}</td>
                        <td>{team.memberIds.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {canManageTeams ? (
                <>
                  <form className="form-grid" onSubmit={addRobotToTeam}>
                    <label>Equipe para configurar
                      <select value={teamConfig.teamId} onChange={(e) => onTeamSelectionChange(e.target.value)}>
                        {teamsForCurrentSession.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}
                      </select>
                    </label>
                    <label>Nome do robô
                      <input
                        value={teamRobotForm.robotName}
                        onChange={(e) => setTeamRobotForm((prev) => ({ ...prev, robotName: e.target.value }))}
                        required
                      />
                    </label>
                    <label>Categoria da equipe
                      <select
                        value={teamRobotForm.category}
                        onChange={(e) => setTeamRobotForm((prev) => ({ ...prev, category: e.target.value }))}
                      >
                        {MODALITIES.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </label>
                    <button className="btn btn-primary" type="submit">Adicionar robô na equipe</button>
                  </form>

                  <ul>
                    {selectedTeamRobots.length === 0 ? (
                      <li>Nenhum robô cadastrado para a equipe selecionada.</li>
                    ) : (
                      selectedTeamRobots.map((robot) => (
                        <li key={robot.id}>{robot.name} - {robot.category}</li>
                      ))
                    )}
                  </ul>

                  <form className="form-grid" onSubmit={addMemberToTeam}>
                    <label>Adicionar membro na equipe
                      <select
                        value={teamConfig.memberId}
                        onChange={(e) => setTeamConfig((prev) => ({ ...prev, memberId: e.target.value }))}
                      >
                        {activeMembers.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
                      </select>
                    </label>
                    <button className="btn" type="submit">Adicionar membro</button>
                  </form>

                  <ul>
                    {selectedTeamMembers.map((member) => (
                      <li key={member.id}>{member.fullName} ({member.registration})</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="hint-box">Apenas ADMIN ou membro capitão de equipe podem cadastrar robôs e adicionar membros.</p>
              )}
            </section>
          </section>
        ) : null}

        {view === "tournaments" ? (
          <section className="panel">
            <h2>Torneios e participação</h2>

            {canCreateTournament ? (
              <form className="form-grid" onSubmit={createTournament}>
                <label>Nome do campeonato
                  <input
                    value={newTournament.name}
                    onChange={(e) => setNewTournament((prev) => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </label>
                <fieldset className="modalities-box">
                  <legend>Modalidades do torneio (1 ou mais)</legend>
                  <div className="modalities-grid">
                    {MODALITIES.map((item) => (
                      <label key={item} className="checkbox-inline">
                        <input
                          type="checkbox"
                          checked={newTournament.modalities.includes(item)}
                          onChange={() => toggleTournamentModality(item)}
                        />
                        {item}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label>Data do evento
                  <input
                    type="date"
                    value={newTournament.eventDate}
                    onChange={(e) => setNewTournament((prev) => ({ ...prev, eventDate: e.target.value }))}
                    required
                  />
                </label>
                <label>Status
                  <select
                    value={newTournament.status}
                    onChange={(e) => setNewTournament((prev) => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </label>
                <button className="btn btn-primary" type="submit">Criar campeonato</button>
              </form>
            ) : null}

            {canCreateParticipation ? (
              <form className="form-grid" onSubmit={createParticipation}>
                <label>Torneio
                  <select value={participationForm.tournamentId} onChange={(e) => setParticipationForm((p) => ({ ...p, tournamentId: e.target.value }))}>
                    {tournaments.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.status})</option>)}
                  </select>
                </label>
                <label>Equipe
                  <select value={participationForm.teamId} onChange={(e) => onParticipationTeamChange(e.target.value)}>
                    {participationTeams.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}
                  </select>
                </label>
                <label>Robô da equipe
                  <select value={participationForm.robotId} onChange={(e) => setParticipationForm((p) => ({ ...p, robotId: e.target.value }))}>
                    {participationRobots.map((robot) => <option key={robot.id} value={robot.id}>{robot.name} ({robot.category})</option>)}
                  </select>
                </label>
                <label>Membro
                  <select value={participationForm.memberId} onChange={(e) => setParticipationForm((p) => ({ ...p, memberId: e.target.value }))}>
                    {participationMembers.map((m) => <option key={m.id} value={m.id}>{m.fullName} ({m.status})</option>)}
                  </select>
                </label>
                <label>Função no evento
                  <input value={participationForm.eventRole} onChange={(e) => setParticipationForm((p) => ({ ...p, eventRole: e.target.value }))} />
                </label>
                <button className="btn btn-primary" type="submit">Vincular</button>
              </form>
            ) : null}

            <p className="hint-box">
              Somente capitão da equipe (ou ADMIN) pode inscrever robô no campeonato. O membro participante
              precisa pertencer à equipe informada e cada membro pode estar em apenas uma equipe.
            </p>

            <div className="table-wrap">
              <table>
                <thead><tr><th>Torneio</th><th>Modalidades</th><th>Status</th><th>Data</th><th>Participantes</th></tr></thead>
                <tbody>
                  {tournaments.map((t) => (
                    <tr key={t.id}>
                      <td>{t.name}</td>
                      <td>{t.modalities.join(" | ")}</td>
                      <td>{t.status}</td>
                      <td>{t.eventDate}</td>
                      <td>{participations.filter((p) => p.tournamentId === t.id).length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <section className="panel-sub">
              <h3>Membros por torneio</h3>
              <select value={queryTournamentId} onChange={(e) => setQueryTournamentId(e.target.value)}>
                {tournaments.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <ul>
                {membersByTournament.length === 0 ? <li>Nenhum participante</li> : membersByTournament.map((i) => <li key={i.id}>{i.fullName} - {i.eventRole} - {i.teamName}</li>)}
              </ul>
            </section>

            <section className="panel-sub">
              <h3>Torneios por membro</h3>
              <select value={queryMemberId} onChange={(e) => setQueryMemberId(e.target.value)}>
                {members.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
              </select>
              <ul>
                {tournamentsByMember.length === 0 ? <li>Nenhum torneio</li> : tournamentsByMember.map((t) => <li key={t.id}>{t.name} - {t.eventDate} - Modalidades: {t.modalities.join(" / ")} - Equipe: {t.teamName}</li>)}
              </ul>
            </section>
          </section>
        ) : null}

        {errorMessage ? <p className="error-box">{errorMessage}</p> : null}
      </main>
    </div>
  );
}

export default App;
