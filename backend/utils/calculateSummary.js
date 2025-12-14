export default function calculateSummary(json) {
    if (!json || !json.HealthData || !json.HealthData.Record) {
      return { hr: [], hrv: [], steps: [], sleep: [] };
    }
  
    const records = Array.isArray(json.HealthData.Record)
      ? json.HealthData.Record
      : [json.HealthData.Record];
  
    const hr = [];
    const hrv = [];
    const steps = [];
    const sleep = [];
  
    for (const r of records) {
      const type = r.type;
      const value = Number(r.value);
      const date = r.startDate?.split(" ")[0];
  
      if (!date || isNaN(value)) continue;
  
      if (type === "HKQuantityTypeIdentifierHeartRate") {
        hr.push({ date, hr: value });
      }
  
      if (type === "HKQuantityTypeIdentifierHeartRateVariabilitySDNN") {
        hrv.push({ date, hrv: value });
      }
  
      if (type === "HKQuantityTypeIdentifierStepCount") {
        steps.push({ date, steps: value });
      }
  
      if (type === "HKCategoryTypeIdentifierSleepAnalysis") {
        sleep.push({ date, sleep: value });
      }
    }
  
    return { hr, hrv, steps, sleep };
  }
  