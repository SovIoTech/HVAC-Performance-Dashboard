import React, { useRef } from "react";
import { Upload } from "lucide-react";
import Button from "./Button";

const DataUploader = ({ onDataLoaded }) => {
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split("\n");

      console.log(
        "%c--- RAW CSV CHECK ---",
        "color: #b91c1c; font-weight: bold;"
      );
      console.log("Header:", rows[0]);
      console.log("Row 1 Raw:", rows[1]);

      const parsedData = rows
        .slice(1)
        .map((row, index) => {

          if (!row.trim()) return null;

          const cols = row.split(",");

          if (cols.length < 10) {
            console.warn(`Row ${index + 1} skipped (not enough columns):`, row);
            return null;
          }

          const dataPoint = {
            time: cols[0]?.split(" ")[1]?.slice(0, 5) || "00:00",
            tReturn: parseFloat(cols[3]),
            rhReturn: parseFloat(cols[4]),
            tSupply: parseFloat(cols[5]),
            rhSupply: parseFloat(cols[6]),
            powerTotal: parseFloat(cols[2]),
            eer: parseFloat(cols[9]),
            tons: parseFloat(cols[7]),
          };

          if (index < 3) {
            console.log(`Parsed Row ${index + 1}:`, dataPoint);
          }

          return dataPoint;
        })
        .filter(Boolean);

      console.log(`Total valid rows parsed: ${parsedData.length}`);
      onDataLoaded(parsedData);
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex justify-end">
      <input
        type="file"
        accept=".csv"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
      />
      <Button onClick={() => fileInputRef.current.click()} variant="default">
        <Upload size={16} className="mr-2 inline" />
        Upload Engineer CSV
      </Button>
    </div>
  );
};

export default DataUploader;
