export const adaptLivePayload = (rawJson) => {

  const payload = Array.isArray(rawJson) ? rawJson[0] : rawJson;
  if (!payload) return null;

  let tReturn = payload.TempF_SHT;
  if (!tReturn && payload.TempC_SHT) {
    tReturn = (payload.TempC_SHT * 9) / 5 + 32;
  }

  let tSupply = payload.TempF_TMP117;
  if (!tSupply && payload.TempC_TMP117) {
    tSupply = (payload.TempC_TMP117 * 9) / 5 + 32;
  }

  return {
    timestamp: new Date().toISOString(),

    tReturn: tReturn || 75,
    rhReturn: payload.Hum_SHT || payload.humidity || 50,
    tSupply: tSupply || 55,
    rhSupply: 90,

    voltage: payload.BatV || payload.batteryVoltageDragino || 0,
    sensorName: payload.Ext_sensor || "Unknown",

    powerTotal: payload.power || 25.0,
  };
};
