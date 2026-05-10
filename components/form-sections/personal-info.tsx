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

interface PersonalInfoProps {
  formData: FormData
  updateFormData: (field: keyof FormData, value: string) => void
}

const suffixes = ["Jr.", "Sr.", "II", "III", "IV", "V"]
const genders = ["Male", "Female"]
const civilStatuses = ["Single", "Married", "Widowed", "Separated", "Divorced"]

export function PersonalInfoSection({ formData, updateFormData }: PersonalInfoProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
          Full Name (Pangalan)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name (Apelyido) *</Label>
            <Input
              id="lastName"
              placeholder="e.g., Dela Cruz"
              value={formData.lastName}
              onChange={(e) => updateFormData("lastName", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name (Unang Pangalan) *</Label>
            <Input
              id="firstName"
              placeholder="e.g., Juan"
              value={formData.firstName}
              onChange={(e) => updateFormData("firstName", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="middleName">Middle Name (Gitnang Pangalan)</Label>
            <Input
              id="middleName"
              placeholder="e.g., Santos"
              value={formData.middleName}
              onChange={(e) => updateFormData("middleName", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="suffix">Suffix (Hulapi)</Label>
            <Select
              value={formData.suffix}
              onValueChange={(value) => updateFormData("suffix", value)}
            >
              <SelectTrigger id="suffix">
                <SelectValue placeholder="Select suffix" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {suffixes.map((suffix) => (
                  <SelectItem key={suffix} value={suffix}>
                    {suffix}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
          Personal Details (Mga Detalye)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="birthdate">Birthdate (Petsa ng Kapanganakan) *</Label>
            <Input
              id="birthdate"
              type="date"
              value={formData.birthdate}
              onChange={(e) => updateFormData("birthdate", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gender">Gender (Kasarian) *</Label>
            <Select
              value={formData.gender}
              onValueChange={(value) => updateFormData("gender", value)}
            >
              <SelectTrigger id="gender">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                {genders.map((gender) => (
                  <SelectItem key={gender} value={gender}>
                    {gender}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="civilStatus">Civil Status (Katayuang Sibil) *</Label>
            <Select
              value={formData.civilStatus}
              onValueChange={(value) => updateFormData("civilStatus", value)}
            >
              <SelectTrigger id="civilStatus">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {civilStatuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
          Contact Information (Impormasyon sa Pakikipag-ugnayan)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="e.g., juan.delacruz@email.com"
              value={formData.email}
              onChange={(e) => updateFormData("email", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobileNumber">Mobile Number (Numero ng Cellphone) *</Label>
            <Input
              id="mobileNumber"
              type="tel"
              placeholder="e.g., 09171234567"
              value={formData.mobileNumber}
              onChange={(e) => updateFormData("mobileNumber", e.target.value)}
              required
            />
          </div>
        </div>
      </div>
    </div>
  )
}
