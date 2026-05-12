import ReportCard from './ReportCard';

export default function ReportList({ reports, loading }) {
  if (loading) {
    return (
      <div className="center-box">
        <span className="spinner" aria-label="Loading" />
      </div>
    );
  }

  if (!reports.length) {
    return (
      <div className="empty">
        <div className="empty__icon">🗂️</div>
        <div className="empty__text">No reports found.</div>
      </div>
    );
  }

  return (
    <div className="report-list">
      {reports.map(r => <ReportCard key={r._id} report={r} />)}
    </div>
  );
}
