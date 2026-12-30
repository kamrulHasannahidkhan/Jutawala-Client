"use client";
import { allDivision, districtsOf, thanaNamesOf, upazilaNamesOf } from "@bangladeshi/bangladesh-address";
import { useEffect, useRef, useState } from "react";
import { API } from "@/lib/api";
import { authHeaders, getToken } from "@/lib/auth";

const districts = allDivision().flatMap((d) => districtsOf(d)).sort();

const dhakaExtra = [
  "Adabor", "Airport", "Badda", "Banani", "Bangshal", "Bhashantek", "Bhatara", "Chawkbazar", "Dakshinkhan",
  "Darus Salam", "Gendaria", "Hatirjheel", "Hazaribagh", "Jatrabari", "Kadamtali", "Kafrul", "Kalabagan",
  "Kamrangirchar", "Khilgaon", "Khilkhet", "Mugda", "New Market", "Paltan", "Rampura", "Rupnagar",
  "Shah Ali", "Shahbagh", "Shahjahanpur", "Sher-e-Bangla Nagar", "Shyampur", "Tejgaon Industrial",
  "Turag", "Uttara West", "Uttarkhan", "Wari", "Ashulia", "Hemayetpur",
];
const suburban = ["Ashulia", "Dhamrai", "Dohar", "Hemayetpur", "Keraniganj", "Nawabganj", "Savar"];

export default function Location({ onZone, district: saved = "", thana: savedThana = "" }: { onZone: (zone: string) => void; district?: string; thana?: string }) {
  const [district, setDistrict] = useState(saved);
  const [thana, setThana] = useState(savedThana);
  const ref = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (saved || !getToken()) return;
    fetch(`${API}/api/customer/me`, { headers: authHeaders() })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        for (const key of ["name", "phone", "address"]) {
          const field = ref.current?.form?.elements.namedItem(key) as HTMLInputElement | null;
          if (field && !field.value) field.value = data.user[key] || "";
        }
        if (data.user.district) choose(data.user.district, data.user.thana || "");
      })
      .catch(() => {});
  }, []);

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
      <select ref={ref} name="district" required className="input" value={district} onChange={(e) => choose(e.target.value, "")}>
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
