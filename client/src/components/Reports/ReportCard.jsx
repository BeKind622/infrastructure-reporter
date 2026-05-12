import { Link } from 'react-router-dom';
import StatusBadge from '../UI/StatusBadge';
import { ISSUE_MAP } from '../../utils/constants';

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)   return 'just now';
  if (m < 60)  return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24)  return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30)  return `${d}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function ReportCard({ report }) {
  const issue = ISSUE_MAP[report.issueType] || { icon: '🔧', label: report.issueType };
  const title = report.aiMetadata?.summary || report.description || issue.label;
  const thumb = report.images?.[0];

  return (
    <Link to={`/reports/${report._id}`} className="rcard">
      {thumb ? (
        <img className="rcard__img" src={thumb} alt="Report" />
      ) : (
        <div className="rcard__placeholder">{issue.icon}</div>
      )}
      <div className="rcard__body">
        <span className="rcard__type">{issue.label}</span>
        <span className="rcard__title">{title.length > 60 ? title.slice(0, 60) + '…' : title}</span>
        {report.location?.address && (
          <span className="rcard__location">📍 {report.location.address.split(',').slice(0, 2).join(',')}</span>
        )}
        <div className="rcard__footer">
          <StatusBadge status={report.status} />
          <span className="rcard__date">{timeAgo(report.createdAt)}</span>
        </div>
      </div>
    </Link>
  );
}
