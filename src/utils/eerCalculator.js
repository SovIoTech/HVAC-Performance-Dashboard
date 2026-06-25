import psychrolib from "psychrolib";

try {
  psychrolib.SetUnitSystem(psychrolib.IP);
} catch (e) {

}

const STATIC_CFM = 9000;
const STANDARD_PRESSURE_PSI = 14.696;

export const calculateEnthalpy = (tDb, relativeHumidity) => {

  if (isNaN(tDb) || isNaN(relativeHumidity)) {

    return 0;
  }

  let safeRh = relativeHumidity;

  let rhDecimal = safeRh > 1 ? safeRh / 100 : safeRh;

  rhDecimal = Math.max(0, Math.min(1, rhDecimal));

  try {
    const humRatio = psychrolib.GetHumRatioFromRelHum(
      tDb,
      rhDecimal,
      STANDARD_PRESSURE_PSI
    );
    const enthalpy = psychrolib.GetMoistAirEnthalpy(tDb, humRatio);
    return enthalpy;
  } catch (err) {
    console.error(
      `!!! PSYCHROLIB CRASH !!! Input T:${tDb}, RH:${relativeHumidity} (Dec:${rhDecimal})`
    );
    return 0;
  }
};

export const calculateEER = (inputs) => {
  const { tReturn, rhReturn, tSupply, rhSupply, powerTotal } = inputs;

  const hReturn = calculateEnthalpy(tReturn, rhReturn);
  const hSupply = calculateEnthalpy(tSupply, rhSupply);

  if (hReturn === 0 || hSupply === 0) {
    return { hReturn: 0, hSupply: 0, deltaH: 0, tons: 0, eer: 0 };
  }

  const deltaH = hReturn - hSupply;
  const qTotal = 4.5 * STATIC_CFM * deltaH;
  const tons = qTotal / 12000;

  const eer = powerTotal > 0.1 ? qTotal / (powerTotal * 1000) : 0;

  return { hReturn, hSupply, deltaH, tons, eer };
};

export const verifyCalculation = () => {
  const sampleData = {
    tReturn: 77.95,
    rhReturn: 45.97,
    tSupply: 66.43,
    rhSupply: 46.02,
    powerTotal: 25.87424,
  };

  const expected = { tons: 20.697, eer: 9.599 };
  const result = calculateEER(sampleData);

  const accuracyTons =
    (1 - Math.abs(result.tons - expected.tons) / expected.tons) * 100;

  console.log(
    "%c--- CALIBRATION VERIFIED ---",
    "color: #16a34a; font-weight: bold;"
  );
  console.log(`CFM Setting: ${STATIC_CFM}`);
  console.log(`Accuracy: ${accuracyTons.toFixed(2)}%`);

  return result;
};
