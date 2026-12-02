const labels: Record<string, string> = {
  active: "就诊中",
  on_leave: "休假中",
  discharged: "已康复",
  pending: "待确认",
  confirmed: "已确认",
  cancelled: "已取消",
};

export function statusLabel(status: string): string {
  return labels[status] ?? status;
}
