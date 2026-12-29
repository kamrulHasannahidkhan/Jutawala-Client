"use client";
import { allDivision, districtsOf, thanaNamesOf, upazilaNamesOf } from "@bangladeshi/bangladesh-address";
import { useState } from "react";

const districts = allDivision().flatMap((d) => districtsOf(d)).sort();

const dhakaExtra = [
  "Adabor", "Airport", "Badda", "Banani", "Bangshal", "Bhashantek", "Bhatara", "Chawkbazar", "Dakshinkhan",
  "Darus Salam", "Gendaria", "Hatirjheel", "Hazaribagh", "Jatrabari", "Kadamtali", "Kafrul", "Kalabagan",
  "Kamrangirchar", "Khilgaon", "Khilkhet", "Mugda", "New Market", "Paltan", "Rampura", "Rupnagar",
  "Shah Ali", "Shahbagh", "Shahjahanpur", "Sher-e-Bangla Nagar", "Shyampur", "Tejgaon Industrial",
  "Turag", "Uttara West", "Uttarkhan", "Wari", "Ashulia", "Hemayetpur",
];
const suburban = ["Ashulia", "Dhamrai", "Dohar", "Hemayetpur", "Keraniganj", "Nawabganj", "Savar"];

export default function Location({ onZone }: { onZone: (zone: string) => void }) {
  const [district, setDistrict] = useState("");
  const [thana, setThana] = useState("");

  const thanas = district
    ? [...new Set([...upazilaNamesOf(district), ...thanaNamesOf(district), ...(district === "Dhaka" ? dhakaExtra : [])])].sort()
    : [];

  function choose(d: string, t: string) {
    setDistrict(d);
    setThana(t);
    onZone(d !== "Dhaka" ? "outside" : suburban.includes(t) ? "suburban" : "dhaka");
  }

  return (
    <>
      <select name="district" required className="input" value={district} onChange={(e) => choose(e.target.value, "")}>
        <option value="">Select district</option>
        {districts.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select name="thana" required className="input" value={thana} disabled={!district} onChange={(e) => choose(district, e.target.value)}>
        <option value="">Select thana / upazila</option>
        {thanas.map((t) => <option key={t}>{t}</option>)}
        {district && <option value="Other">Other (write it in address)</option>}
      </select>
    </>
  );
}
