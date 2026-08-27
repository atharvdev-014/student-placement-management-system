const StatusBadge = ({ status }) => {
  const map = {
    Applied: 'badge-applied',
    Shortlisted: 'badge-shortlisted',
    Selected: 'badge-selected',
    Rejected: 'badge-rejected',
  };
  return <span className={map[status] || 'badge bg-gray-100 text-gray-800'}>{status}</span>;
};

export default StatusBadge;
