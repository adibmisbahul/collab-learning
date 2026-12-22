import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/statCard";
import dataDashboard from "../data/dataDashboard.json";
import "./dashboard.css";

const FILTER_OPTIONS = ["semua", "aktif", "selesai", "tertunda"];

const Dashboard = () => {
  const navigate = useNavigate();

  // state dan hooks
  const [activeMenu, setActiveMenu] = useState("ringkasan");
  const [selectedFilter, setSelectedFilter] = useState("semua");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // function dan event handler
  const handleMenuChange = (menu) => {
    setActiveMenu(menu);
  };

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  const handleLogout = () => {
    navigate("/");
  };

  // Filter data berdasarkan tombol yang dipilih
  const filteredActivities = dataDashboard.activities.filter((item) => {
    if (selectedFilter === "semua") {
      return true;
    }
    return item.status === selectedFilter;
  });

  // Ambil daftar nama anggota unik dari data activities
  const memberNames = [
    ...new Set(dataDashboard.activities.map((item) => item.owner)),
  ];

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">Kiln</div>
        <nav className="dashboard-nav">
          <button
            type="button"
            className={`dashboard-nav-item ${
              activeMenu === "ringkasan" ? "active" : ""
            }`}
            onClick={() => handleMenuChange("ringkasan")}
          >
            Ringkasan
          </button>
          <button
            type="button"
            className={`dashboard-nav-item ${
              activeMenu === "tugas" ? "active" : ""
            }`}
            onClick={() => handleMenuChange("tugas")}
          >
            Tugas Tim
          </button>
        </nav>
        <button
          type="button"
          className="dashboard-logout-btn"
          onClick={handleLogout}
        >
          Keluar ke Login
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header-left">
            <div>
              <h1 className="dashboard-title">
                {activeMenu === "ringkasan" ? "Dashboard" : "Tugas Tim"}
              </h1>
              <p className="dashboard-subtitle">
                {activeMenu === "ringkasan"
                  ? `Halo, ${dataDashboard.user.name} (${dataDashboard.user.role})`
                  : "Pembagian tugas setiap anggota tim Kiln"}
              </p>
            </div>
          </div>
        </header>

        {isLoading ? (
          <p className="dashboard-state-message">Memuat data dashboard...</p>
        ) : activeMenu === "ringkasan" ? (
          <>
            <section className="dashboard-stats-grid">
              {dataDashboard.stats.map((stat) => (
                <StatCard
                  key={stat.id}
                  title={stat.title}
                  value={stat.value}
                  note={stat.note}
                />
              ))}
            </section>

            <section className="dashboard-panel">
              <div className="dashboard-panel-header">
                <h2>Aktivitas Proyek</h2>
                <div className="dashboard-filter-group">
                  {FILTER_OPTIONS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      className={`dashboard-filter-btn ${
                        selectedFilter === filter ? "active" : ""
                      }`}
                      onClick={() => handleFilterChange(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {filteredActivities.length === 0 ? (
                <p className="dashboard-state-message">
                  Belum ada tugas dengan status "{selectedFilter}".
                </p>
              ) : (
                <div className="dashboard-table-wrap">
                  <table className="dashboard-table">
                    <thead>
                      <tr>
                        <th>Tugas</th>
                        <th>Penanggung Jawab</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredActivities.map((item) => (
                        <tr key={item.id}>
                          <td>{item.task}</td>
                          <td>{item.owner}</td>
                          <td>
                            <span
                              className={`dashboard-badge status-${item.status}`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        ) : (
          <section className="dashboard-team-grid">
            {memberNames.map((member) => {
              const memberTasks = dataDashboard.activities.filter(
                (item) => item.owner === member
              );
              const completedCount = memberTasks.filter(
                (item) => item.status === "selesai"
              ).length;

              return (
                <article key={member} className="dashboard-panel">
                  <div className="dashboard-team-header">
                    <h2>{member}</h2>
                    <span className="dashboard-stat-note">
                      {completedCount} / {memberTasks.length} selesai
                    </span>
                  </div>

                  <ul className="dashboard-task-list">
                    {memberTasks.map((taskItem) => (
                      <li key={taskItem.id} className="dashboard-task-item">
                        <span>{taskItem.task}</span>
                        <span
                          className={`dashboard-badge status-${taskItem.status}`}
                        >
                          {taskItem.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;