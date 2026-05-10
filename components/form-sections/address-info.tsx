"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { FormData } from "../registration-form"

interface AddressProps {
  formData: FormData
  updateFormData: (field: keyof FormData, value: string) => void
}

const regions = [
  { code: "NCR", name: "National Capital Region (NCR)" },
  { code: "CAR", name: "Cordillera Administrative Region (CAR)" },
  { code: "I", name: "Region I - Ilocos Region" },
  { code: "II", name: "Region II - Cagayan Valley" },
  { code: "III", name: "Region III - Central Luzon" },
  { code: "IV-A", name: "Region IV-A - CALABARZON" },
  { code: "IV-B", name: "Region IV-B - MIMAROPA" },
  { code: "V", name: "Region V - Bicol Region" },
  { code: "VI", name: "Region VI - Western Visayas" },
  { code: "VII", name: "Region VII - Central Visayas" },
  { code: "VIII", name: "Region VIII - Eastern Visayas" },
  { code: "IX", name: "Region IX - Zamboanga Peninsula" },
  { code: "X", name: "Region X - Northern Mindanao" },
  { code: "XI", name: "Region XI - Davao Region" },
  { code: "XII", name: "Region XII - SOCCSKSARGEN" },
  { code: "XIII", name: "Region XIII - Caraga" },
  { code: "BARMM", name: "BARMM" },
]

// Sample provinces by region (simplified for demonstration)
const provincesByRegion: Record<string, string[]> = {
  NCR: ["Metro Manila"],
  CAR: ["Abra", "Apayao", "Benguet", "Ifugao", "Kalinga", "Mountain Province"],
  I: ["Ilocos Norte", "Ilocos Sur", "La Union", "Pangasinan"],
  II: ["Batanes", "Cagayan", "Isabela", "Nueva Vizcaya", "Quirino"],
  III: ["Aurora", "Bataan", "Bulacan", "Nueva Ecija", "Pampanga", "Tarlac", "Zambales"],
  "IV-A": ["Batangas", "Cavite", "Laguna", "Quezon", "Rizal"],
  "IV-B": ["Marinduque", "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Romblon"],
  V: ["Albay", "Camarines Norte", "Camarines Sur", "Catanduanes", "Masbate", "Sorsogon"],
  VI: ["Aklan", "Antique", "Capiz", "Guimaras", "Iloilo", "Negros Occidental"],
  VII: ["Bohol", "Cebu", "Negros Oriental", "Siquijor"],
  VIII: ["Biliran", "Eastern Samar", "Leyte", "Northern Samar", "Samar", "Southern Leyte"],
  IX: ["Zamboanga del Norte", "Zamboanga del Sur", "Zamboanga Sibugay"],
  X: ["Bukidnon", "Camiguin", "Lanao del Norte", "Misamis Occidental", "Misamis Oriental"],
  XI: ["Davao de Oro", "Davao del Norte", "Davao del Sur", "Davao Occidental", "Davao Oriental"],
  XII: ["Cotabato", "Sarangani", "South Cotabato", "Sultan Kudarat"],
  XIII: ["Agusan del Norte", "Agusan del Sur", "Dinagat Islands", "Surigao del Norte", "Surigao del Sur"],
  BARMM: ["Basilan", "Lanao del Sur", "Maguindanao del Norte", "Maguindanao del Sur", "Sulu", "Tawi-Tawi"],
}

// Sample cities/municipalities (simplified)
const citiesByProvince: Record<string, string[]> = {
  "Metro Manila": ["Manila", "Quezon City", "Makati", "Pasig", "Taguig", "Parañaque", "Caloocan", "Las Piñas", "Mandaluyong", "Pasay", "Marikina", "Muntinlupa", "Valenzuela", "San Juan", "Malabon", "Navotas", "Pateros"],
  Cebu: ["Cebu City", "Mandaue", "Lapu-Lapu", "Talisay", "Danao", "Toledo", "Bogo", "Carcar", "Naga"],
  "Davao del Sur": ["Davao City", "Digos", "Bansalan", "Hagonoy", "Kiblawan", "Magsaysay", "Malalag", "Matanao", "Padada", "Santa Cruz", "Sulop"],
  Cavite: ["Imus", "Bacoor", "Dasmariñas", "General Trias", "Kawit", "Noveleta", "Rosario", "Cavite City", "Tagaytay", "Trece Martires"],
  Laguna: ["Santa Rosa", "Biñan", "Calamba", "San Pedro", "Cabuyao", "San Pablo", "Los Baños", "Bay", "Alaminos", "Calauan"],
  Bulacan: ["Malolos", "Meycauayan", "San Jose del Monte", "Obando", "Marilao", "Bocaue", "Balagtas", "Guiguinto", "Plaridel", "Pulilan"],
  Pampanga: ["San Fernando", "Angeles", "Mabalacat", "Guagua", "Porac", "Apalit", "Arayat", "Bacolor", "Candaba", "Floridablanca"],
}

// Sample barangays (simplified)
const barangaysByCity: Record<string, string[]> = {
  "Quezon City": ["Bagumbayan", "Batasan Hills", "Commonwealth", "Culiat", "Diliman", "Fairview", "Holy Spirit", "Kamuning", "Loyola Heights", "Novaliches", "Project 6", "Tandang Sora"],
  Makati: ["Bel-Air", "Forbes Park", "Legaspi", "Poblacion", "San Antonio", "San Lorenzo", "Santa Cruz", "Urdaneta", "Valenzuela"],
  "Cebu City": ["Apas", "Banilad", "Busay", "Capitol Site", "Guadalupe", "Lahug", "Mabolo", "Pardo", "Talamban", "Tisa"],
  "Davao City": ["Agdao", "Buhangin", "Catalunan Grande", "Ma-a", "Matina", "Obrero", "Panacan", "Poblacion", "Talomo", "Toril"],
}

export function AddressSection({ formData, updateFormData }: AddressProps) {
  const provinces = formData.region ? provincesByRegion[formData.region] || [] : []
  const cities = formData.province ? citiesByProvince[formData.province] || [] : []
  const barangays = formData.cityMunicipality ? barangaysByCity[formData.cityMunicipality] || [] : []

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
          Current Address (Kasalukuyang Tirahan)
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="region">Region (Rehiyon) *</Label>
            <Select
              value={formData.region}
              onValueChange={(value) => {
                updateFormData("region", value)
                updateFormData("province", "")
                updateFormData("cityMunicipality", "")
                updateFormData("barangay", "")
              }}
            >
              <SelectTrigger id="region">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region) => (
                  <SelectItem key={region.code} value={region.code}>
                    {region.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="province">Province (Lalawigan) *</Label>
            <Select
              value={formData.province}
              onValueChange={(value) => {
                updateFormData("province", value)
                updateFormData("cityMunicipality", "")
                updateFormData("barangay", "")
              }}
              disabled={!formData.region}
            >
              <SelectTrigger id="province">
                <SelectValue placeholder={formData.region ? "Select province" : "Select region first"} />
              </SelectTrigger>
              <SelectContent>
                {provinces.map((province) => (
                  <SelectItem key={province} value={province}>
                    {province}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cityMunicipality">City/Municipality (Lungsod/Bayan) *</Label>
            <Select
              value={formData.cityMunicipality}
              onValueChange={(value) => {
                updateFormData("cityMunicipality", value)
                updateFormData("barangay", "")
              }}
              disabled={!formData.province}
            >
              <SelectTrigger id="cityMunicipality">
                <SelectValue placeholder={formData.province ? "Select city/municipality" : "Select province first"} />
              </SelectTrigger>
              <SelectContent>
                {cities.length > 0 ? (
                  cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="other">Other (Please specify below)</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="barangay">Barangay *</Label>
            <Select
              value={formData.barangay}
              onValueChange={(value) => updateFormData("barangay", value)}
              disabled={!formData.cityMunicipality}
            >
              <SelectTrigger id="barangay">
                <SelectValue placeholder={formData.cityMunicipality ? "Select barangay" : "Select city first"} />
              </SelectTrigger>
              <SelectContent>
                {barangays.length > 0 ? (
                  barangays.map((barangay) => (
                    <SelectItem key={barangay} value={barangay}>
                      {barangay}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="other">Other (Please specify below)</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="zipCode">Zip Code (Postal Code) *</Label>
            <Input
              id="zipCode"
              placeholder="e.g., 1100"
              value={formData.zipCode}
              onChange={(e) => updateFormData("zipCode", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="streetAddress">
              House No./Street/Subdivision (Numero ng Bahay/Kalye/Subdibisyon) *
            </Label>
            <Input
              id="streetAddress"
              placeholder="e.g., 123 Rizal Street, Villa Maria Subdivision"
              value={formData.streetAddress}
              onChange={(e) => updateFormData("streetAddress", e.target.value)}
              required
            />
          </div>
        </div>
      </div>
    </div>
  )
}
