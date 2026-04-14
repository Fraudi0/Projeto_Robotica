import { useMemo, useState } from "react";
import "./App.css";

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
  { id: "t1", name: "Robo Challenge Mogi", category: "Linha", status: "ACTIVE", eventDate: "2026-05-20" },
  { id: "t2", name: "Copa Universitária Estadual", category: "Resgate", status: "ACTIVE", eventDate: "2026-08-11" },
  { id: "t3", name: "Etapa Interna Semestral", category: "Protótipo", status: "INACTIVE", eventDate: "2026-03-15" }
];

const INITIAL_PARTICIPATIONS = [
  { id: "p1", tournamentId: "t1", memberId: "m1", eventRole: "Programadora" },
  { id: "p2", tournamentId: "t2", memberId: "m2", eventRole: "Eletrônica" }
];

function App() {
  const [session, setSession] = useState(null);
  const [view, setView] = useState("dashboard");
  const [loginEmail, setLoginEmail] = useState("admin@robotica.local");
  const [loginPassword, setLoginPassword] = useState("12345678");
  const [errorMessage, setErrorMessage] = useState("");

  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [tournaments] = useState(INITIAL_TOURNAMENTS);
  const [participations, setParticipations] = useState(INITIAL_PARTICIPATIONS);

  const [filters, setFilters] = useState({ name: "", registration: "", roleInTeam: "", course: "", status: "" });
  const [newMember, setNewMember] = useState({ fullName: "", registration: "", roleInTeam: "", course: "" });

  const [participationForm, setParticipationForm] = useState({
    tournamentId: INITIAL_TOURNAMENTS[0].id,
    memberId: INITIAL_MEMBERS[0].id,
    eventRole: ""
  });
  const [queryTournamentId, setQueryTournamentId] = useState(INITIAL_TOURNAMENTS[0].id);
  const [queryMemberId, setQueryMemberId] = useState(INITIAL_MEMBERS[0].id);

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
        return { id: p.id, fullName: member?.fullName || "Não encontrado", eventRole: p.eventRole };
      });
  }, [participations, queryTournamentId, members]);

  const tournamentsByMember = useMemo(() => {
    return participations
      .filter((p) => p.memberId === queryMemberId)
      .map((p) => tournaments.find((t) => t.id === p.tournamentId))
      .filter(Boolean);
  }, [participations, queryMemberId, tournaments]);

  const canManageMembers = session?.profile === "ADMIN" || session?.profile === "MEMBER";
  const canCreateMember = session?.profile === "ADMIN";
  const canCreateParticipation = session?.profile === "ADMIN";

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

  function updateMember(memberId) {
    const target = members.find((m) => m.id === memberId);
    if (!target) return;
    const isAdmin = session?.profile === "ADMIN";
    const isSelf = session?.profile === "MEMBER" && session.memberId === memberId;
    if (!isAdmin && !isSelf) {
      setErrorMessage("AUTH_FORBIDDEN: sem permissão para atualizar este membro.");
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
    const member = members.find((m) => m.id === participationForm.memberId);
    if (!tournament || !member || tournament.status !== "ACTIVE" || member.status !== "ACTIVE") {
      setErrorMessage("VALIDATION_ERROR: somente membro e torneio ativos podem ser vinculados.");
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
        memberId: participationForm.memberId,
        tournamentId: participationForm.tournamentId,
        eventRole: participationForm.eventRole.trim() || "Sem função"
      }
    ]);
    setParticipationForm((prev) => ({ ...prev, eventRole: "" }));
    setErrorMessage("");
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
                  {filteredMembers.map((m) => {
                    const canEdit = session.profile === "ADMIN" || (session.profile === "MEMBER" && session.memberId === m.id);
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
          </section>
        ) : null}

        {view === "tournaments" ? (
          <section className="panel">
            <h2>Torneios e participação</h2>
            {canCreateParticipation ? (
              <form className="form-grid" onSubmit={createParticipation}>
                <label>Torneio
                  <select value={participationForm.tournamentId} onChange={(e) => setParticipationForm((p) => ({ ...p, tournamentId: e.target.value }))}>
                    {tournaments.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.status})</option>)}
                  </select>
                </label>
                <label>Membro
                  <select value={participationForm.memberId} onChange={(e) => setParticipationForm((p) => ({ ...p, memberId: e.target.value }))}>
                    {members.map((m) => <option key={m.id} value={m.id}>{m.fullName} ({m.status})</option>)}
                  </select>
                </label>
                <label>Função no evento
                  <input value={participationForm.eventRole} onChange={(e) => setParticipationForm((p) => ({ ...p, eventRole: e.target.value }))} />
                </label>
                <button className="btn btn-primary" type="submit">Vincular</button>
              </form>
            ) : null}

            <div className="table-wrap">
              <table>
                <thead><tr><th>Torneio</th><th>Categoria</th><th>Status</th><th>Data</th><th>Participantes</th></tr></thead>
                <tbody>
                  {tournaments.map((t) => (
                    <tr key={t.id}>
                      <td>{t.name}</td>
                      <td>{t.category}</td>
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
                {membersByTournament.length === 0 ? <li>Nenhum participante</li> : membersByTournament.map((i) => <li key={i.id}>{i.fullName} - {i.eventRole}</li>)}
              </ul>
            </section>

            <section className="panel-sub">
              <h3>Torneios por membro</h3>
              <select value={queryMemberId} onChange={(e) => setQueryMemberId(e.target.value)}>
                {members.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
              </select>
              <ul>
                {tournamentsByMember.length === 0 ? <li>Nenhum torneio</li> : tournamentsByMember.map((t) => <li key={t.id}>{t.name} - {t.eventDate}</li>)}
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
