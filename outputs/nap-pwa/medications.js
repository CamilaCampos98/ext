// Agendamento e registros; nunca calcula dose nem recomenda compensar dose esquecida.
const Medications = (() => {
  function activeOn(plan, day) {
    return Boolean(plan && plan.active !== false && plan.startDate <= day && (!plan.endDate || day <= plan.endDate));
  }

  function scheduledAt(plan, day, routineMinutes) {
    if (!activeOn(plan, day)) return null;
    const minutes = plan.scheduleType === "routine"
      ? routineMinutes
      : /^([01]\d|2[0-3]):[0-5]\d$/.test(plan.time || "")
        ? Number(plan.time.slice(0, 2)) * 60 + Number(plan.time.slice(3, 5))
        : NaN;
    if (!Number.isFinite(minutes) || minutes < 0 || minutes >= 1440) return null;
    return `${day}T${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}:00`;
  }

  function doseId(planId, day) {
    return `med-dose-${planId}-${day}`;
  }

  return { activeOn, scheduledAt, doseId };
})();

if (typeof module !== "undefined") module.exports = Medications;
