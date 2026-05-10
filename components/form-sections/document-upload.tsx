"use client"

import { useCallback, useState } from "react"
import { Label } from "@/components/ui/label"
import { Upload, X, FileText, Image, File } from "lucide-react"
import type { FormData } from "../registration-form"

interface DocumentUploadProps {
  formData: FormData
  updateFormData: (field: keyof FormData, value: File[]) => void
}

const acceptedFileTypes = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]

const requiredDocuments = [
  "Valid Government ID (e.g., Philippine Passport, Driver's License, PhilSys ID)",
  "Birth Certificate (PSA/NSO Certified)",
  "Proof of Address (Barangay Certificate, Utility Bill)",
  "2x2 ID Photo (White Background)",
]

export function DocumentUploadSection({ formData, updateFormData }: DocumentUploadProps) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const newFiles = Array.from(e.dataTransfer.files).filter((file) =>
          acceptedFileTypes.includes(file.type)
        )
        updateFormData("documents", [...formData.documents, ...newFiles])
      }
    },
    [formData.documents, updateFormData]
  )

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        const newFiles = Array.from(e.target.files).filter((file) =>
          acceptedFileTypes.includes(file.type)
        )
        updateFormData("documents", [...formData.documents, ...newFiles])
      }
    },
    [formData.documents, updateFormData]
  )

  const removeFile = useCallback(
    (index: number) => {
      const newFiles = formData.documents.filter((_, i) => i !== index)
      updateFormData("documents", newFiles)
    },
    [formData.documents, updateFormData]
  )

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) {
      return <Image className="w-5 h-5 text-accent" />
    }
    if (fileType === "application/pdf") {
      return <FileText className="w-5 h-5 text-destructive" />
    }
    return <File className="w-5 h-5 text-muted-foreground" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
          Required Documents (Mga Kinakailangang Dokumento)
        </h3>
        
        <div className="bg-muted rounded-lg p-4 mb-6">
          <p className="text-sm text-muted-foreground mb-3">
            Please upload clear copies of the following documents:
          </p>
          <ul className="space-y-2">
            {requiredDocuments.map((doc, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-primary font-medium">{index + 1}.</span>
                {doc}
              </li>
            ))}
          </ul>
        </div>

        <Label className="mb-3 block">Upload Documents *</Label>
        
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileInput}
            multiple
            accept={acceptedFileTypes.join(",")}
          />
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="w-7 h-7 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Drag and drop files here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Supported formats: JPEG, PNG, GIF, PDF, DOC, DOCX (Max 10MB each)
              </p>
            </div>
          </div>
        </div>

        {/* Uploaded Files List */}
        {formData.documents.length > 0 && (
          <div className="mt-4 space-y-2">
            <Label className="text-sm text-muted-foreground">
              Uploaded Files ({formData.documents.length})
            </Label>
            <div className="space-y-2">
              {formData.documents.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-card border border-border rounded-lg p-3"
                >
                  <div className="flex items-center gap-3">
                    {getFileIcon(file.type)}
                    <div>
                      <p className="text-sm font-medium text-foreground truncate max-w-[200px] md:max-w-[300px]">
                        {file.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="p-1.5 rounded-full hover:bg-destructive/10 transition-colors"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <p className="text-sm text-foreground">
          <strong>Note:</strong> By submitting this application, you confirm that all
          information provided is true and accurate. False information may result in
          the rejection of your application.
        </p>
      </div>
    </div>
  )
}
