const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 text-sm min-w-0">
    <Icon className="w-4 h-4 text-[#ff734d] flex-shrink-0" />
    <div className="flex items-center gap-2 min-w-0">
      <span className="text-[#000000]/60">{label}:</span>
      <span className="text-[#010D3E] font-medium min-w-0 [overflow-wrap:anywhere]">{value}</span>
    </div>
  </div>
);

export default InfoItem;
