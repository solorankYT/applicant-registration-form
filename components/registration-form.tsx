"use client"

import { useState, useCallback } from "react"
import { PersonalInfoSection } from "./form-sections/personal-info"
import { AddressSection } from "./form-sections/address-info"
import { DocumentUploadSection } from "./form-sections/document-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export interface FormData {
  // Personal Info
  firstName: string
  middleName: string
  lastName: string
  suffix: string
  birthdate: string
  gender: string
  civilStatus: string
  email: string
  mobileNumber: string
  // Address
  region: string
  province: string
  cityMunicipality: string
  barangay: string
  streetAddress: string
  zipCode: string
  // Documents
  documents: File[]
}

const initialFormData: FormData = {
  firstName: "",
  middleName: "",
  lastName: "",
  suffix: "",
  birthdate: "",
  gender: "",
  civilStatus: "",
  email: "",
  mobileNumber: "",
  region: "",
  province: "",
  cityMunicipality: "",
  barangay: "",
  streetAddress: "",
  zipCode: "",
  documents: [],
}

export function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const updateFormData = useCallback((field: keyof FormData, value: string | File[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
  }

  const steps = [
    { number: 1, title: "Personal Info" },
    { number: 2, title: "Address" },
    { number: 3, title: "Documents" },
  ]

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="pt-12 pb-12 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-20 h-20 text-green-600" />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-3">
            Registration Successful!
          </h2>
          <p className="text-muted-foreground mb-6">
            Salamat po! Your application has been submitted successfully.
            <br />
            We will review your information and contact you soon.
          </p>
          <Button
            onClick={() => {
              setFormData(initialFormData)
              setCurrentStep(1)
              setIsSubmitted(false)
            }}
          >
            Submit Another Application
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="border-b border-border pb-6">
        <CardTitle className="text-2xl font-semibold text-foreground">
          Applicant Registration Form
        </CardTitle>
        <CardDescription>
          Please complete all required fields to submit your application.
        </CardDescription>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mt-6">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    currentStep >= step.number
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {currentStep > step.number ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`text-xs mt-2 font-medium ${
                    currentStep >= step.number
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-3 transition-colors ${
                    currentStep > step.number ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        {currentStep === 1 && (
          <PersonalInfoSection formData={formData} updateFormData={updateFormData} />
        )}
        {currentStep === 2 && (
          <AddressSection formData={formData} updateFormData={updateFormData} />
        )}
        {currentStep === 3 && (
          <DocumentUploadSection formData={formData} updateFormData={updateFormData} />
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            Back
          </Button>
          {currentStep < 3 ? (
            <Button onClick={handleNext}>Continue</Button>
          ) : (
            <Button onClick={handleSubmit}>Submit Application</Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
