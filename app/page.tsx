'use client';

import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, TrendingUp, Settings, Play, FileText } from 'lucide-react';
import styles from './page.module.css';

interface Risk {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  riskRank: number;
  category: string;
  source: string;
  scannedAt: string;
}

interface Stats {
  total: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'config'>('dashboard');
  const [risks, setRisks] = useState<Risk[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, critical: 0, high: 0, medium: 0, low: 0 });
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchRisks();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (response.ok) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  const fetchRisks = async () => {
    const response = await fetch('/api/risks');
    if (response.ok) {
      const data = await response.json();
      setRisks(data.risks);
      setStats(data.stats);
    }
  };

  const handleManualScan = async () => {
    setIsScanning(true);
    try {
      const response = await fetch('/api/scan', { method: 'POST' });
      if (response.ok) {
        await fetchRisks();
      }
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const handleGenerateReport = async (type: 'daily' | 'weekly') => {
    const response = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type }),
    });

    if (response.ok) {
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated and sent!`);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.loginContainer}>
        <div className={styles.loginBox}>
          <Shield size={48} className={styles.loginIcon} />
          <h1>Risk Monitoring Agent</h1>
          <p>Admin Control Panel</p>
          <form onSubmit={handleLogin} className={styles.loginForm}>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.loginInput}
            />
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={styles.loginButton}>
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <Shield size={32} />
            <h1>Risk Monitoring Agent</h1>
          </div>
          <nav className={styles.nav}>
            <button
              className={activeTab === 'dashboard' ? styles.navActive : ''}
              onClick={() => setActiveTab('dashboard')}
            >
              <TrendingUp size={18} />
              Dashboard
            </button>
            <button
              className={activeTab === 'config' ? styles.navActive : ''}
              onClick={() => setActiveTab('config')}
            >
              <Settings size={18} />
              Configuration
            </button>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {activeTab === 'dashboard' ? (
          <>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>Total Risks</h3>
                <div className={styles.statNumber}>{stats.total}</div>
              </div>
              <div className={`${styles.statCard} ${styles.critical}`}>
                <h3>Critical</h3>
                <div className={styles.statNumber}>{stats.critical}</div>
              </div>
              <div className={`${styles.statCard} ${styles.high}`}>
                <h3>High</h3>
                <div className={styles.statNumber}>{stats.high}</div>
              </div>
              <div className={`${styles.statCard} ${styles.medium}`}>
                <h3>Medium</h3>
                <div className={styles.statNumber}>{stats.medium}</div>
              </div>
              <div className={`${styles.statCard} ${styles.low}`}>
                <h3>Low</h3>
                <div className={styles.statNumber}>{stats.low}</div>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.actionButton}
                onClick={handleManualScan}
                disabled={isScanning}
              >
                <Play size={18} />
                {isScanning ? 'Scanning...' : 'Run Manual Scan'}
              </button>
              <button
                className={styles.actionButton}
                onClick={() => handleGenerateReport('daily')}
              >
                <FileText size={18} />
                Generate Daily Report
              </button>
              <button
                className={styles.actionButton}
                onClick={() => handleGenerateReport('weekly')}
              >
                <FileText size={18} />
                Generate Weekly Report
              </button>
            </div>

            <div className={styles.risksSection}>
              <h2>Recent Risks</h2>
              {risks.length === 0 ? (
                <p className={styles.noRisks}>No risks detected yet. Run a manual scan to start monitoring.</p>
              ) : (
                <div className={styles.risksList}>
                  {risks.map((risk) => (
                    <div key={risk.id} className={`${styles.riskCard} ${styles[risk.severity]}`}>
                      <div className={styles.riskHeader}>
                        <span className={styles.severityBadge}>{risk.severity.toUpperCase()}</span>
                        <span className={styles.riskRank}>Risk: {risk.riskRank}/100</span>
                      </div>
                      <h3>{risk.title}</h3>
                      <p>{risk.description}</p>
                      <div className={styles.riskMeta}>
                        <span>Category: {risk.category}</span>
                        <span>Source: {risk.source}</span>
                        <span>{new Date(risk.scannedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className={styles.configSection}>
            <h2>Configuration</h2>
            <p className={styles.configNote}>
              Configuration panel will allow you to manage:
            </p>
            <ul className={styles.configList}>
              <li>News sources (add/edit/remove)</li>
              <li>Keywords for scanning (add/edit/remove)</li>
              <li>Industries and industry-specific keywords</li>
              <li>Alert recipients (email and WhatsApp)</li>
              <li>Scan intervals and scheduling</li>
            </ul>
            <p className={styles.configNote}>
              For now, use the API endpoints to configure the system:
            </p>
            <div className={styles.apiEndpoints}>
              <code>GET /api/config - Get current configuration</code>
              <code>POST /api/config - Update configuration</code>
              <code>POST /api/sources - Add news source</code>
              <code>POST /api/keywords - Add keyword</code>
              <code>POST /api/industries - Add industry</code>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
